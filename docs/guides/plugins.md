# Plugins & Writing a Plugin

Kiln keeps built mod JARs free of extra runtime library dependencies. Optional third-party integrations — such as **JEI**, **EMI**, and **Fabric Mod Menu** — are isolated inside compile-time plugins implementing `KilnPlugin`.

When a plugin activates for a target, Kiln injects its Maven repository and `compileOnly` / `modCompileOnly` dependency into `build.gradle`, adds any Fabric entrypoints into `fabric.mod.json`, and emits standalone compat Java classes under `compat/`.

::: info Stage 1 (Built-In Rust) vs Stage 2/3 (External Plugins)
Today (**Stage 1**), plugins are built-in Rust modules inside `crates/kiln-emit/src/plugins/` compiled with the `kiln` toolchain. Out-of-process / WASM custom plugins (**Stage 2**) and registry installation (**Stage 3**) are planned — see the [Roadmap](/reference/roadmap).
:::

---

## Using Built-In Plugins (`[plugins]` in `kiln.toml`)

Enable, disable, or pin Maven artifact versions per plugin under `[plugins]` in `kiln.toml`:

```toml
[plugins]
jei = true
emi = true
modmenu = true

# Or override the default Maven coordinate version:
# jei = { enabled = true, version = "20.0.0.4" }
```

### Activation Rules

| Plugin | Loaders | Default Behavior (when omitted from `[plugins]`) | Explicit Config |
| --- | --- | --- | --- |
| `jei` | Fabric, NeoForge | Auto-enabled when any `recipe_type` sets `jei = true` | `jei = false` disables globally; `jei = true` enables on supported versions |
| `emi` | Fabric, NeoForge | Auto-enabled when any `recipe_type` sets `emi = true` | `emi = false` disables globally; `emi = true` enables on supported versions |
| `modmenu` | Fabric | Opt-in (`false` unless enabled) | `modmenu = true` wires `<ModCls>ModMenuCompat` when `config:` is declared |

- If you enable a plugin that has no verified default version for a target (such as `jei = true` on `1.21.3` or `emi = true` on `1.21.3+`), Kiln skips that plugin cleanly so `--all` builds still succeed, unless you supply `{ enabled = true, version = "..." }`.
- Unknown keys under `[plugins]` emit a non-fatal warning during `kiln check`, `kiln build`, and `kiln plugins`.

### Inspecting Plugin Status

Run `kiln plugins` inside any project directory to see every built-in plugin, whether `[plugins]` enables or disables it, and its resolved target versions:

```bash
kiln plugins examples/rubymod
```

```text
Built-in Kiln plugins (Stage 1):
  - jei [fabric, neoforge] (enabled in kiln.toml)
      Just Enough Items (@JeiPlugin) categories for custom recipe_type machines
      targets: 1.21.1-fabric (19.76.1.484), 1.21.1-neoforge (19.76.1.484), 1.21.4-fabric (20.0.0.4), ...
  - emi [fabric, neoforge] (enabled in kiln.toml)
      EMI (@EmiEntrypoint) recipe viewer integration for custom recipe_type machines
      targets: 1.21.1-fabric (1.1.24+1.21.1), 1.21.1-neoforge (1.1.24+1.21.1)
  - modmenu [fabric] (enabled in kiln.toml)
      Fabric Mod Menu config button integration wired to client ModConfigScreen
      targets: 1.21.1-fabric (11.0.3), 1.21.3-fabric (12.0.1), 1.21.4-fabric (13.0.1), 1.21.5-fabric (14.0.2)
```

---

## How the `KilnPlugin` Architecture Works

All Stage 1 plugin types live in `crates/kiln-emit/src/plugins/mod.rs`:

```rust
pub struct MavenRepo {
    pub name: String,
    pub url: String,
}

pub struct GradleDep {
    pub configuration: String,
    pub notation: String,
}

pub struct PluginMetadata {
    pub id: &'static str,
    pub description: &'static str,
    pub loaders: &'static [Loader],
}

#[derive(Debug, Clone, Default, PartialEq, Eq)]
pub struct PluginContributions {
    pub maven_repos: Vec<MavenRepo>,
    pub gradle_deps: Vec<GradleDep>,
    pub fabric_entrypoints: Vec<(String, String)>,
    pub files: Vec<(String, String)>,
}
```

Every plugin implements the `KilnPlugin` trait:

- `metadata(&self) -> PluginMetadata` — ID (`"modmenu"`, `"jei"`, `"emi"`), description, and supported loaders (`Loader::Fabric`, `Loader::NeoForge`).
- `default_version(&self, profile: &TargetProfile) -> Option<&'static str>` — verified default Maven version for `(profile.target.loader, profile.target.version)`, or `None` when unavailable.
- `resolved_version(&self, profile, plugins)` — provided default implementation checking `plugins.version_override(id)` first and falling back to `default_version(profile)`.
- `is_active(&self, ir: &ModIr, profile: &TargetProfile, plugins: &PluginsConfig) -> bool` — decides whether the plugin should contribute to the current target and IR.
- `contribute(&self, ir: &ModIr, profile: &TargetProfile, plugins: &PluginsConfig) -> Result<PluginContributions, String>` — returns repositories, Gradle dependencies, Fabric entrypoints, and generated `(relative_path, contents)` files.

When emitting a target, `collect_plugin_contributions(ir, profile, plugins)` runs every active plugin and merges the results:

1. **Deduplicates `maven_repos`** by normalized lowercase URL (trailing `/` stripped), so `emi` and `modmenu` both referencing TerraformersMC emit only one `maven { ... }` block.
2. **Deduplicates `gradle_deps`** by `(configuration, notation)`.
3. **Injects `fabric_entrypoints`** into the generated `fabric.mod.json` `entrypoints` object (for example `"modmenu"`, `"jei_mod_plugin"`, or `"emi"`).
4. **Writes all `files`** into the target Gradle project alongside core emitted sources.

---

## Step-by-Step: Writing a Custom Stage 1 Plugin

Built-in reference implementations live in `crates/kiln-emit/src/plugins/modmenu.rs`, `jei.rs`, and `emi.rs`. Follow these five steps to add a new integration plugin.

### Step 1: Create `crates/kiln-emit/src/plugins/<id>.rs`

Below is the pattern used by `ModMenuPlugin` (`crates/kiln-emit/src/plugins/modmenu.rs`), using `genco::lang::java`, Kiln's naming helpers, and `render_java_file`:

```rust
use genco::lang::java;
use genco::prelude::*;
use kiln_ir::ModIr;
use kiln_targets::{Loader, McVersion, PluginsConfig, TargetProfile};

use crate::java::render_java_file;
use crate::naming::{main_class_name, mod_package};

use super::{GradleDep, KilnPlugin, MavenRepo, PluginContributions, PluginMetadata};

const LOADERS: &[Loader] = &[Loader::Fabric];

pub struct ExampleCompatPlugin;

fn emit_compat_class(ir: &ModIr) -> java::Tokens {
    let pkg = mod_package(&ir.mod_id);
    let mod_cls = main_class_name(&ir.mod_id);
    let cls_name = format!("{mod_cls}ExampleCompat");
    let compat_api = &java::import("com.example.api", "CompatEntrypoint");
    let cfg_screen = &java::import(format!("{pkg}.client"), "ModConfigScreen");

    quote! {
        public class $cls_name implements $compat_api {
            @Override
            public Object create() {
                return $cfg_screen.class;
            }
        }
    }
}

impl KilnPlugin for ExampleCompatPlugin {
    fn metadata(&self) -> PluginMetadata {
        PluginMetadata {
            id: "example_compat",
            description: "Example third-party mod integration",
            loaders: LOADERS,
        }
    }

    fn default_version(&self, profile: &TargetProfile) -> Option<&'static str> {
        if profile.target.loader != Loader::Fabric {
            return None;
        }
        match profile.target.version {
            McVersion::V1_21_1 => Some("1.0.0"),
            McVersion::V1_21_3 | McVersion::V1_21_4 | McVersion::V1_21_5 => None,
        }
    }

    fn is_active(&self, ir: &ModIr, profile: &TargetProfile, plugins: &PluginsConfig) -> bool {
        profile.target.loader == Loader::Fabric
            && !ir.items.is_empty()
            && plugins.is_enabled("example_compat") == Some(true)
            && self.resolved_version(profile, plugins).is_some()
    }

    fn contribute(
        &self,
        ir: &ModIr,
        profile: &TargetProfile,
        plugins: &PluginsConfig,
    ) -> Result<PluginContributions, String> {
        let ver = self
            .resolved_version(profile, plugins)
            .ok_or_else(|| "example_compat active without version".to_string())?;
        let pkg = mod_package(&ir.mod_id);
        let pkg_dir = format!("src/main/java/{}", pkg.replace('.', "/"));
        let compat_pkg = format!("{pkg}.compat");
        let mod_cls = main_class_name(&ir.mod_id);
        let cls_name = format!("{mod_cls}ExampleCompat");

        let java_src = render_java_file(&compat_pkg, emit_compat_class(ir))?;

        Ok(PluginContributions {
            maven_repos: vec![MavenRepo {
                name: "ExampleMaven".to_string(),
                url: "https://maven.example.com/".to_string(),
            }],
            gradle_deps: vec![GradleDep {
                configuration: "modCompileOnly".to_string(),
                notation: format!("com.example:example-api:{ver}"),
            }],
            fabric_entrypoints: vec![(
                "example_compat".to_string(),
                format!("{compat_pkg}.{cls_name}"),
            )],
            files: vec![(format!("{pkg_dir}/compat/{cls_name}.java"), java_src)],
        })
    }
}
```

::: tip `genco` Clippy Note
Pass owned `String` values directly to `java::import(format!("{pkg}.client"), "...")` rather than `&format!(...)` to satisfy `clippy::needless-borrows-for-generic-args`.
:::

### Step 2: Register the Plugin in `crates/kiln-emit/src/plugins/mod.rs`

Expose the module, add it to `builtin_plugins()`, and add its ID to `known_plugin_ids()` so `kiln.toml` `[plugins]` accepts it without warnings:

```rust
pub mod emi;
pub mod example_compat;
pub mod jei;
pub mod modmenu;

pub fn builtin_plugins() -> Vec<Box<dyn KilnPlugin>> {
    vec![
        Box::new(jei::JeiPlugin),
        Box::new(emi::EmiPlugin),
        Box::new(modmenu::ModMenuPlugin),
        Box::new(example_compat::ExampleCompatPlugin),
    ]
}

pub fn known_plugin_ids() -> &'static [&'static str] {
    &["jei", "emi", "modmenu", "example_compat"]
}
```

### Step 3: Dedicated-Server Safety & Compatibility Checklist

- **Compile-only Gradle scopes:** Use `"modCompileOnly"` on Fabric when depending on remapped Fabric APIs (such as `com.terraformersmc:modmenu` or `dev.emi:emi-fabric`), and `"compileOnly"` for NeoForge or loader-agnostic common APIs (such as `mezz.jei:jei-*-common-api`). Never use `implementation` or `modImplementation` for optional integrations.
- **No unconditional imports in main mod classes:** Isolate plugin classes under `<pkg>.compat` and let the target mod discover them lazily via `fabric_entrypoints` (Fabric) or annotations such as `@JeiPlugin` / `@EmiEntrypoint` (NeoForge). That guarantees dedicated servers and clients without the optional mod installed never throw `ClassNotFoundException`.
- **Return `None` for unverified MC versions:** Return `None` from `default_version` whenever a target version has no verified Maven artifact rather than guessing coordinates. Users can still opt in manually with `{ enabled = true, version = "..." }` in `kiln.toml`.
- **Branch on `TargetProfile` when APIs differ:** Use `profile.target.version` and `profile.flags` inside your Java emitter if the third-party mod changed signatures between `1.21.1` and `1.21.5`.

### Step 4: Add Emitter Tests in `crates/kiln-emit/tests/emit_tests.rs`

Use `kiln_emit::emit_target_in_memory_with_options` and `KilnManifest::parse_str` to verify file generation, `build.gradle` injection, `fabric.mod.json` entrypoints, disables, and version overrides:

```rust
let manifest = KilnManifest::parse_str(
    r#"
[mod]
id = "testmod"
name = "Test Mod"
version = "0.1.0"

[targets]
versions = ["1.21.1", "1.21.5"]
loaders = ["fabric", "neoforge"]

[plugins]
modmenu = true
jei = false
"#,
)
.unwrap();

let files: HashMap<_, _> = kiln_emit::emit_target_in_memory_with_options(
    &res.ir,
    &profile,
    kiln_emit::EmitOptions {
        include_smoke_tests: false,
        plugins: manifest.plugins.clone(),
    },
)
.unwrap()
.into_iter()
.collect();
```

### Step 5: Verify Across Targets and Headless Servers

Run the full verification pipeline before opening a PR:

```bash
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace
cargo run -p kiln-cli -- plugins examples/rubymod
cargo run -p kiln-cli -- test examples/rubymod --all --compile-only
cargo run -p kiln-cli -- test examples/rubymod --target 1.21.1-fabric
cargo run -p kiln-cli -- test examples/rubymod --target 1.21.5-fabric
cargo run -p kiln-cli -- test examples/rubymod --target 1.21.5-neoforge
```

Confirm both `--all --compile-only` builds (proving Maven coordinates resolve and compile on every target) and live headless server checks pass (`failed=0`), proving the emitted `fabric.mod.json` entrypoints are dedicated-server safe.

---

## Upcoming: External & Custom Plugins (Stage 2 & Stage 3)

Notice that `KilnPlugin::contribute` takes `(&ModIr, &TargetProfile, &PluginsConfig)` and returns pure data (`PluginContributions` — Maven repos, dependencies, Fabric entrypoints, and generated file paths). That boundary is already shaped for external plugins:

- **Stage 2 (Out-of-process / WASM plugins):** Kiln will pipe serialized `ModIr` + `TargetProfile` JSON to an external executable or WASM module (`protoc`-style) and collect `PluginContributions` JSON back without recompiling `kiln`.
- **Stage 3 (Plugin manager / GitHub registry):** `kiln plugin install ...` once `ir_schema` stabilizes.

Track progress on the [Roadmap](/reference/roadmap).

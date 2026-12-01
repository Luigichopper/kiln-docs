# Your First Mod

This guide walks through creating, checking, building, testing, and packaging a multi-loader Minecraft mod using the `kiln` CLI.

## 1. Scaffold a Project

Use `kiln init` with one of three starter templates:

::: code-group
```bash [minimal]
kiln init mymod --name "My Mod" --template minimal
```
```bash [full]
kiln init mymod --name "My Mod" --template full
```
```bash [worldgen]
kiln init mymod --name "My Mod" --template worldgen
```
:::

- `minimal` — scaffolds `kiln.toml` and a glowing starter `example_gem` item with a procedural texture.
- `full` — adds typed multi-scope `config.kiln`, a `gamerule` + Brigadier `command`, and an `es_es` translation file (`lang`).
- `worldgen` — adds leaves, a custom `sapling`, a `tree` `feature`, and a `biome_modifier`.

Inside `mymod/`, Kiln creates:

```text
mymod/
├── kiln.toml                  # Mod metadata + enabled target versions/loaders
├── assets/
│   └── textures/              # Optional hand-drawn PNG textures & .bbmodel files
└── src/
    └── items/
        └── example_gem.kiln   # Your .kiln declarations (any subfolder layout)
```

## 2. Inspect `kiln.toml`

`kiln.toml` defines your mod identity and which targets to generate:

```toml
[mod]
id = "mymod"
name = "My Mod"
version = "0.1.0"
authors = ["Author"]
license = "MIT"

[targets]
versions = ["1.21.1", "1.21.3", "1.21.4", "1.21.5"]
loaders = ["fabric", "neoforge"]
```

Kiln scans **every `.kiln` file recursively under `src/`**. Organize files however you like (`src/items/`, `src/blocks/`, `src/worldgen/`, etc.) — symbols resolve across all files automatically.

## 3. Check & Format

Run static validation across all configured targets and format your source files canonically (4-space indentation):

```bash
kiln check mymod
kiln fmt mymod
```

To verify formatting in CI without modifying files:

```bash
kiln fmt mymod --check
```

## 4. Build & Package Mod JARs

Emit standalone Java + Gradle projects under `build/targets/<version>-<loader>/`:

```bash
# Emit and compile every configured target via Gradle
kiln build mymod --all --compile

# Or target a single version/loader while iterating
kiln build mymod --target 1.21.5-neoforge --compile
```

Once built, collect all runnable JARs (excluding `-sources`, `-dev`, and `-javadoc` artifacts) into a clean `dist/` folder:

```bash
kiln package mymod --all --skip-compile --out build/dist
```

::: tip Hot Reloading While Authoring
Use `kiln watch mymod --target 1.21.5-fabric` (add `--compile` if desired) to automatically re-check and re-emit whenever `kiln.toml`, `src/**/*.kiln`, or `assets/` changes.
:::

## 5. Run Headless Smoke Tests

Verify your generated mod against a real dedicated server without opening the Minecraft client:

```bash
# Compile all 8 targets (with test harness excluded from production builds)
kiln test mymod --all --compile-only

# Boot a headless server and run in-world checks
kiln test mymod --target 1.21.5-fabric
kiln test mymod --target 1.21.5-neoforge
```

`kiln test` temporarily emits `KilnSmokeTest.java` behind `-Dkiln.test=true`, boots the Gradle `runKilnTest` headless server task, inspects `kiln-test-report.json` and server logs for fatal errors, and immediately restores clean production sources when finished.

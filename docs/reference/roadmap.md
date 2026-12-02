# Roadmap

Where Kiln stands today and what is planned next.

## Current Baseline (`v0.1.0`)

- **8-target compiler matrix:** `1.21.1`, `1.21.3`, `1.21.4`, `1.21.5` × Fabric & NeoForge.
- **Zero-dependency Mojmap Java + Gradle output** verified via `kiln test` headless servers.
- **35+ declarative blocks:** Items, consumables/drinks, shears, armor, potions, machines, custom `recipe_type` + auto JEI/EMI, fluids & gases, Blockbench `.bbmodel` rigs & keyframe animations, animal/tamable mobs, villager trades, structures, biomes, dimensions & skyboxes, networking, player data, keybinds, GUIs, HUD overlays, procedural textures, variants, data maps, typed configs + auto config screens, commands, gamerules, and multi-language `lang`.
- **Tooling:** `kiln` CLI (`init`, `check`, `build`, `fmt`, `doctor`, `package`, `test`, `watch`) + `kiln-lsp` + VS Code extension.
- **Custom Domain (`docs.kilnmc.org`):** Moved from GitHub Pages project subpath `/kiln-docs/` to `https://docs.kilnmc.org`.

---

## Near-Term: Distribution & Documentation

- **Automated Prebuilt GitHub Releases:** Tagging `v*` triggers `.github/workflows/release.yml` to attach prebuilt `kiln` + `kiln-lsp` binaries for Windows (`x86_64`), Linux (`x86_64`), and macOS (`arm64` / `x86_64`), plus the `.vsix` extension bundle.
- **VS Code Marketplace & Open VSX Publishing:** Publish the `.kiln` extension so users can install syntax highlighting and `kiln-lsp` from the Extensions view in one click.
- **Plugin Architecture (Stage 1 Done → Stage 2/3 Planned):** Stage 1 extracted `jei`, `emi`, and Fabric `modmenu` behind `KilnPlugin` and `[plugins]` in `kiln.toml` (`kiln plugins` — see [Plugins & Writing a Plugin](/guides/plugins)). Stage 2 adds out-of-process / WASM custom plugins piped JSON `ModIr` (`protoc`-style); Stage 3 introduces a GitHub-backed plugin installer once `ir_schema` stabilizes.
- **Live WASM Browser Playground:** Compile `kiln-syntax`, `kiln-ir`, and `kiln-emit` (all pure Rust with no C system dependencies) to `wasm32-unknown-unknown` and embed an interactive editor inside VitePress for live `.kiln` diagnostics and instant Java preview (replacing the static [Output Explorer](/explorer) snapshots).

---

## Minecraft Version Support (`1.21.6+` and `26.x`)

Adding new Minecraft releases relies on auditing API changes cleanly in `kiln-targets` and verifying with headless `kiln test` runs:

1. **Incremental `1.21.6+` / `1.21.11` evaluation:** Audit data-component, client-item, and registry updates across Fabric Loom and ModDevGradle.
2. **`26.x` Release Line & Mapping Verification:** Minecraft's transition toward unobfuscated releases requires an early audit of **Mojmap assumptions vs unobfuscated artifact layout**, Loom / ModDevGradle coordinates, and package/method renames before wiring new `TargetProfile` flags. Expect a dedicated reference-diff audit before `26.x` targets are enabled.

---

## Longer-Term: Language Stability & Versioned Docs

- **Schema & Syntax Versioning:** Freeze `.kiln` v1.0 language semantics alongside versioned VitePress doc snapshots and strict migration diagnostics whenever syntax evolves.
- **Deepened In-World Testing:** Extend `kiln test` to execute synthetic Brigadier command invocations, test `gamerule` clamping at runtime, grow saplings, and trigger feature placement verification.

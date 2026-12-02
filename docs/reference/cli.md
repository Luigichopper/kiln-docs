# CLI Commands

All subcommands belong to the `kiln` binary (`crates/kiln-cli`).

## Summary

| Command | Purpose |
| --- | --- |
| `kiln init` | Scaffold a new Kiln mod project (`--template minimal|full|worldgen`) |
| `kiln use` | Inspect or set the active target slug in `.kiln/active` |
| `kiln check` | Parse and semantically check all `src/**/*.kiln` files and assets |
| `kiln build` | Emit Gradle projects under `build/targets/<version>-<loader>/` |
| `kiln run` | Emit and launch Minecraft client or server for a target |
| `kiln fmt` | Format `.kiln` source files canonically (`--check` for CI) |
| `kiln doctor` | Verify JDK 21, Gradle, `kiln-lsp`, and project health |
| `kiln package` | Compile and collect runnable mod JARs into `dist/` |
| `kiln test` | Compile targets and/or run headless dedicated-server smoke tests |
| `kiln watch` | Poll `kiln.toml`, `src/`, and `assets/` and rebuild on changes |
| `kiln targets` | List resolved target profiles and feature flags from `kiln.toml` |
| `kiln plugins` | List built-in integrations (`jei`, `emi`, `modmenu`) and configured status |
| `kiln dump-ast` | Parse a single `.kiln` file and print its AST |
| `kiln dump-ir` | Lower a project to version-agnostic IR JSON for a target |

---

## Key Commands & Flags

### `kiln init <dir>`
- `--id <mod_id>` — lowercase alphanumeric/underscore mod ID (defaults from `<dir>`).
- `--name <mod_name>` — human-readable mod name.
- `--template <minimal|full|worldgen>` — starter preset (`minimal` default).

### `kiln build [dir]`
- `--target <slug>` — emit a single target (e.g. `1.21.5-neoforge`).
- `--all` — emit every target configured in `kiln.toml`.
- `--compile` — also run Gradle `build --no-daemon` on each emitted target.

### `kiln run [dir]`
- `--side <client|server>` — launch client (default) or dedicated server.
- `--target <slug>` — override the active target.

### `kiln fmt [path]`
- `--check` — verify canonical formatting without writing files (exits non-zero if changes are needed).

### `kiln package [dir]`
- `--target <slug>` / `--all` — select target(s).
- `--out <dir>` — output directory for collected JARs (default `dist`, relative to project dir).
- `--skip-compile` — reuse already-built JARs under `build/targets/*/build/libs/`.

### `kiln test [dir]`
- `--target <slug>` / `--all` — select target(s).
- `--compile-only` — run Gradle build checks without booting headless servers.
- `--timeout <seconds>` — per-target timeout for headless server tests (default `180`).

### `kiln plugins [dir]`
- Prints every built-in Stage 1 plugin (`jei`, `emi`, `modmenu`), its enabled status in `kiln.toml`, and resolved target versions. See [Plugins & Writing a Plugin](/guides/plugins).

### `kiln watch [dir]`
- `--target <slug>` / `--all` — select target(s).
- `--compile` — run Gradle after each re-emit.
- `--interval-ms <ms>` — polling interval (default `500`).

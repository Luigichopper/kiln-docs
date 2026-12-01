# Installation & Editor Setup

Kiln ships the `kiln` CLI compiler (`kiln-cli`), the `kiln-lsp` language server, and a VS Code extension (`editors/vscode`).

## Prerequisites

Make sure you have:

1. **JDK 21** — required by Gradle and Minecraft `1.21.1`–`1.21.5`.
2. **Rust toolchain (stable)** — needed if installing via `cargo install` or building from source.
3. **Network access on the first Gradle compile** — Fabric Loom and ModDevGradle cache Minecraft, Mojmap mappings, and loader jars locally after the first build.

::: tip Check Your Machine Health
Inside any Kiln mod workspace, run `kiln doctor` to confirm JDK 21, Gradle, `kiln-lsp`, `kiln.toml`, `assets/`, and semantic checks are all working.
:::

## Installing `kiln` and `kiln-lsp`

::: code-group
```bash [Prebuilt Binaries (GitHub Releases)]
# Download the archive matching your OS from:
# https://github.com/Luigichopper/kiln/releases/latest
#
# Assets provided per tagged release (v*):
# - kiln-x86_64-pc-windows-msvc.zip      (Windows x64)
# - kiln-x86_64-unknown-linux-gnu.tar.gz (Linux x64)
# - kiln-aarch64-apple-darwin.tar.gz     (macOS Apple Silicon)
# - kiln-x86_64-apple-darwin.tar.gz      (macOS Intel)
#
# Extract `kiln` and `kiln-lsp` into a directory on your PATH.
```
```bash [cargo install (Git)]
cargo install --git https://github.com/Luigichopper/kiln.git --bin kiln
cargo install --git https://github.com/Luigichopper/kiln.git --bin kiln-lsp
```
```bash [Build From Source]
git clone https://github.com/Luigichopper/kiln.git
cd kiln

# Verify all compiler crates and LSP tests
cargo test --workspace

# Install locally onto your PATH
cargo install --path crates/kiln-cli
cargo install --path crates/kiln-lsp
```
:::

::: info Release Availability Note
Prebuilt binaries and `.vsix` bundles are published automatically whenever a `v*` release tag is pushed. If no release tag has been cut yet for your platform, install via `cargo install` or build from source.
:::

## Editor & IDE Setup (`kiln-lsp` + VS Code)

Kiln includes a full `tower-lsp` language server (`kiln-lsp`) and a VS Code extension under `editors/vscode`.

### Language Server Capabilities

- **Live diagnostics** with fuzzy `"did you mean '...'?"` suggestions
- **One-click quick-fixes** for typos and accidental tab indentation
- **Context-aware completions & snippets** for declarations, properties, vanilla IDs, and resource refs
- **Hover docs** for keywords, hooks, and mod symbols
- **Cross-file Go-to-Definition, Find References, and Workspace Rename**
- **Canonical formatting (`textDocument/formatting`)** matching `kiln fmt`

### Installing the VS Code Extension

- **From Releases / Repo (`kiln-language-0.1.0.vsix`):** Download `kiln-language-*.vsix` from GitHub Releases (or use `editors/vscode/kiln-language-0.1.0.vsix` in a cloned repo) and install via **Extensions → `...` → Install from VSIX...**, or run:

  ```bash
  code --install-extension editors/vscode/kiln-language-0.1.0.vsix
  ```

- **Marketplace & Open VSX:** Planned on the [Roadmap](/reference/roadmap) once v0.1.x stabilization is complete.
- Ensure `kiln-lsp` is on your `PATH` (or configure its binary path in extension settings), then open any folder containing `kiln.toml`.

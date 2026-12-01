# Installation & Editor Setup

Kiln is distributed as a Rust workspace containing the `kiln` CLI (`kiln-cli`) and the `kiln-lsp` language server, plus a VS Code extension under `editors/vscode`.

## Prerequisites

Install the following tools before building or compiling mods:

1. **Rust toolchain (stable)** — via [rustup](https://rustup.rs/) (`cargo` and `rustc`, edition 2021+).
2. **JDK 21** — required by Gradle and Minecraft `1.21.1`–`1.21.5`.
3. **Network access on first Gradle compile** — Fabric Loom and NeoForge ModDevGradle download Minecraft, mappings, and loader dependencies into Gradle's cache on the first build per target.

::: tip Verify Your Environment Anytime
Inside any Kiln mod workspace, run `kiln doctor` to verify that JDK 21, Gradle, `kiln-lsp`, `kiln.toml`, `assets/`, and semantic checks are all healthy.
:::

## Building Kiln from Source

Clone the repository and build or install the CLI and Language Server:

```bash
git clone https://github.com/Luigichopper/kiln.git
cd kiln

# Run the compiler & LSP test suite
cargo test --workspace

# Optional: install kiln and kiln-lsp onto your PATH
cargo install --path crates/kiln-cli
cargo install --path crates/kiln-lsp
```

If you prefer running directly from the repo during development:

```bash
cargo run -p kiln-cli -- --help
```

## Editor & IDE Setup (`kiln-lsp` + VS Code)

Kiln includes a full `tower-lsp` language server (`kiln-lsp`) and a VS Code extension at `editors/vscode`.

### Features Provided by `kiln-lsp`

- **Live diagnostics** with fuzzy `"did you mean '...'?"` suggestions
- **One-click quick-fixes** for typos and accidental tab indentation
- **Context-aware completions & snippets** for top-level blocks, properties, vanilla IDs, and resource references
- **Hover documentation** for keywords, hooks, and mod symbols
- **Cross-file Go-to-Definition, Find References, and Workspace Rename**
- **Canonical formatting (`textDocument/formatting`)** matching `kiln fmt`

### Installing the VS Code Extension

1. Ensure `kiln-lsp` is built (`cargo install --path crates/kiln-lsp`, or point your extension configuration to `target/release/kiln-lsp` / `target/debug/kiln-lsp`).
2. Package or open `editors/vscode` in VS Code (`editors/vscode/kiln-language-0.1.0.vsix` is included in the repository).
3. Open any workspace containing a `kiln.toml` manifest to activate `.kiln` syntax highlighting and `kiln-lsp`.

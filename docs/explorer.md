# Output Explorer

Inspect real Mojmap Java emitted by Kiln across targets from a single `.kiln` input. Switch examples and target loaders/versions below to compare how Kiln lowers data components, registries, gamerules, and hooks.

<OutputExplorer />

::: info Browser WASM Playground Coming Next
The snapshots above show real compiler output from `examples/rubymod`. Because `kiln-syntax`, `kiln-ir`, and `kiln-emit` are pure Rust crates with no C dependencies, a live `wasm32-unknown-unknown` in-browser compiler playground (live diagnostics + Java generation as you type) is on the [Roadmap](/reference/roadmap).
:::

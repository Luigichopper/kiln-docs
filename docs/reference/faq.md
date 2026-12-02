# Limitations, Escape Hatches & FAQ

This page documents Kiln's boundaries honestly so you can evaluate whether Kiln fits your mod before committing to it.

## Does Kiln allow inline raw Java escape hatches?

**No — intentionally.** There is no `raw_java:` block or inline Java injection syntax inside `.kiln` files.

### Why not?
Inline Java tied to one version (`SwordItem`, `Entity.hurt`) would silently break when targeting other versions (`Item.Properties.sword`, `ServerLevel.hurtServer`) or switching between Fabric and NeoForge. Keeping `.kiln` strictly declarative is what allows Kiln to compile cleanly across all 8 targets with zero version-specific fixes in your mod source.

### What are my escape hatches when I need something Kiln doesn't model yet?
You have two clean paths:

1. **Fork/extend the generated Gradle project (`build/targets/<target>/`):**
   Kiln outputs plain, readable, zero-dependency Java + Gradle projects. If your mod grows to need custom Mixins, bespoke shader renderers, or third-party mod APIs, you can take the emitted Java project and maintain or extend it directly with full IDE support.
2. **Add a compile-time `KilnPlugin` integration:**
   Optional mod compatibility modules (`jei`, `emi`, `modmenu`) live behind the `KilnPlugin` trait in `crates/kiln-emit/src/plugins/`. See [Plugins & Writing a Plugin](/guides/plugins) to contribute a new integration without bloating player JAR dependencies.
3. **Request or contribute a declarative primitive:**
   If a Minecraft feature is generally useful across Fabric & NeoForge (for example, new block kinds, AI goals, recipe types, or hook actions), open an issue on [GitHub Issues](https://github.com/Luigichopper/kiln/issues) describing the `.kiln` declaration and target behavior across `1.21.x`.

## What does Kiln *not* support out of the box yet?

- **Arbitrary user-defined functions or module imports in `.kiln`:** Code reuse works through compile-time `material_set` catalogs and `variant_group` loops, plus shared `tier`/`armor`/`feature`/`tag` declarations.
- **Custom Mixin injection:** Mixins are intentionally out of scope for the declarative DSL.
- **Custom 3D block entity renderers (`BER`) or custom particle shaders:** Standard block/entity rendering, Blockbench `.bbmodel` rigs, keyframe animations, emissive glow layers, biome/hex tinting, and vanilla/dust particles are supported natively.
- **Sub-`1.21.1` or `1.21.6+` / `26.x` Minecraft versions:** Only `1.21.1`, `1.21.3`, `1.21.4`, and `1.21.5` (Fabric & NeoForge) are supported today. See the [Roadmap](/reference/roadmap) for upcoming versions.
- **Third-party JEI/EMI on every version:** Auto JEI generation covers `1.21.1`, `1.21.4`, and `1.21.5`; auto EMI covers `1.21.1`. See the [Support Matrix](/reference/support-matrix).

## Why zero runtime library dependencies?

Architectury / multi-loader library frameworks are great when writing complex Java mods directly, but they require players to install an extra dependency mod and wait on bridge updates. Because Kiln generates source code at compile time, your built JAR contains only standard Fabric API or NeoForge API calls — nothing extra for users to download.

## How are command `string` arguments parsed?

Subcommand `string` parameters compile to Brigadier's `StringArgumentType.string()`, which accepts either a single unquoted word or a `"quoted multi-word string"`. Because `greedyString()` must always be the final argument in Brigadier and forbids chaining another parameter afterward, `string()` allows `(note: string, count: int)` in any parameter position.

## How can I see what Java Kiln actually emits?

- Run `kiln build <dir> --target <slug>` and inspect `build/targets/<slug>/src/main/java/`.
- Or preview side-by-side examples right now in the [Output Explorer](/explorer).

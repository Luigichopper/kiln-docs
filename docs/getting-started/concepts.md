# Architecture & Concepts

Understanding how Kiln lowers `.kiln` sources will help you organize larger mods and handle version-specific Minecraft changes cleanly.

## Compiler Pipeline

Kiln compiles a workspace in four deterministic stages:

```text
  .kiln sources ─▶ [1. kiln-syntax]  Indentation lexer, AST parser & formatter
                         │
                         ▼
                  [2. kiln-ir::meta] Compile-time material_set / variant_group expansion & `when` pruning
                         │
                         ▼
                  [3. kiln-ir]       Symbol table, type checking, asset & .bbmodel validation ─▶ ModIr
                         │
                         ▼
                  [4. kiln-emit]     TargetProfile feature flags ─▶ Java (genco), JSON datapacks/assets, PNGs, Gradle
```

1. **Indentation-Based Syntax (`kiln-syntax`):** Blocks use 4 spaces (tabs are rejected with an LSP quick-fix). Statements end at newlines; parenthesized calls and lists can span lines naturally.
2. **Compile-Time Expansion (`meta.rs`):** `material_set` and `variant_group` loops expand *before* semantic checking. Target-specific `when` guards are also evaluated here so code written for `1.21.5` never fails validation on `1.21.1`.
3. **Typed Intermediate Representation (`kiln-ir`):** Every cross-file resource reference (`item ruby`, `block ruby_leaves`, `entity ruby_fox`, `feature ruby_tree`, `potion ruby_vitality`, `tag ...`) is resolved and type-checked. Missing files in `assets/` or malformed `.bbmodel` JSONs are caught during `kiln check`.
4. **Target-Aware Emission (`kiln-emit` + `kiln-targets`):** Using 45+ verified `FeatureFlags`, `kiln-emit` writes clean Mojmap Java using `genco` (with incremental change tracking so unchanged files keep their mtimes during Gradle rebuilds) alongside datapacks, assets, and generated PNGs.

## Declarative By Design

Kiln intentionally keeps `.kiln` **declarative** rather than turning into an unrestricted general-purpose scripting language:

- **What you get:** Typed properties, compile-time `variant_group` loops over `material_set` catalogs, behavior hooks (`on use`, `on tick`, `events:`, `command`), local `let` bindings, conditionals (`if`/`elif`/`else`), `gamerule.<id>` & `config.<key>` lookups, and a rich library of built-in actions.
- **What stays out:** Arbitrary user functions, module import graphs, and unrestricted class definitions. Keeping declarations structured lets Kiln guarantee cross-version lowering (`1.21.1` ↔ `1.21.5`) and zero-dependency Fabric/NeoForge output.

## Target Guards (`when`)

When you want different behavior or properties depending on the Minecraft version or mod loader, use `when`:

```kiln
when version >= 1.21.4:
    tooltip:
        "Uses 1.21.4+ client item definitions"

when loader == fabric:
    # Fabric-only behavior
```

Available conditions inside `when`:
- `version == 1.21.5`, `version >= 1.21.3`, `version < 1.21.4`, `<=`, `>`, `!=`
- `loader == fabric`, `loader == neoforge`, `!=`
- Combined with `and`, `or`, `not`

## Resource References & Namespaces

Throughout `.kiln`, references are explicitly tagged with their kind so diagnostics catch mismatches early:

| Reference Form | Meaning |
| --- | --- |
| `item ruby` | Item from your mod (`<mod_id>:ruby`) |
| `item minecraft:stick` | Vanilla or external modded item |
| `block ruby_ore` | Block from your mod |
| `entity ruby_golem` | Entity from your mod or `minecraft:wolf`, etc. |
| `tag minecraft:is_overworld` | Data tag (`#minecraft:is_overworld`) |
| `feature ruby_tree` | Declared `feature <id>` |
| `potion minecraft:awkward` | Vanilla or custom `potion <id>` |
| `fluid minecraft:lava` | Vanilla or custom `fluid <id>` |
| `biome ruby_highlands` | Vanilla or custom `biome <id>` |

When the namespace is omitted (`item ruby`), Kiln defaults to your `[mod].id` from `kiln.toml` for items/blocks/entities/features/potions, or `minecraft:` for built-in registry constants in effects, particles, and sounds.

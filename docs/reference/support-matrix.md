# Support Matrix

Every declaration, hook, and ecosystem integration in Kiln is listed below alongside its status across the 8 supported targets (`1.21.1`, `1.21.3`, `1.21.4`, `1.21.5` × Fabric & NeoForge).

**Legend:** `Yes` = supported identically • `Partial` = supported with target caveats (see notes) • `No` = skipped/unavailable on that target

## Declarations & Core Systems

| Feature / Declaration | 1.21.1 F / NF | 1.21.3 F / NF | 1.21.4 F / NF | 1.21.5 F / NF | Notes |
| --- | --- | --- | --- | --- | --- |
| `item` (basic, food, drink, tools, armor, shears) | Yes / Yes | Yes / Yes | Yes / Yes | Yes / Yes | `Consumable` split in `1.21.3+`; component `.sword`/`.pickaxe`/`.humanoidArmor` in `1.21.5` |
| `tier` & `armor` | Yes / Yes | Yes / Yes | Yes / Yes | Yes / Yes | `Tier` / `Holder<ArmorMaterial>` in `1.21.1` → records & `equipment/` assets in `1.21.3+` |
| `effect` & `potion` (`brewing:`) | Yes / Yes | Yes / Yes | Yes / Yes | Yes / Yes | Adapted `MobEffects` constants & `applyEffectTick` signatures |
| `enchantment` & `advancement` | Yes / Yes | Yes / Yes | Yes / Yes | Yes / Yes | Prefix-adapted attribute modifiers & JSON schemas |
| `block` (building, foliage, multiface, crop, doors, redstone, `sapling`) | Yes / Yes | Yes / Yes | Yes / Yes | Yes / Yes | Adapted `LeavesBlock` particle subclasses (`1.21.5`) & multiface (`1.21.4+`) |
| `block` custom `state:` & dynamic `light_level` | Yes / Yes | Yes / Yes | Yes / Yes | Yes / Yes | Full `StateDefinition` + blockstate variants JSON |
| `block` machines (`var`, `container:`, `machine_recipes:`) | Yes / Yes | Yes / Yes | Yes / Yes | Yes / Yes | `onRemove` (`1.21.1`–`1.21.4`) vs `preRemoveSideEffects` (`1.21.5`) |
| `recipe_type` (datapack JSON + sync) | Yes / Yes | Yes / Yes | Yes / Yes | Yes / Yes | Uses `RecipeAccess` + `SyncCustomRecipesPayload` on `1.21.3+` |
| `fluid` (`is_gas`, buckets, viscosity, hooks) | Yes / Yes | Yes / Yes | Yes / Yes | Yes / Yes | Adapted `InsideBlockEffectApplier` in `1.21.5` |
| `entity` (`mob`, `animal`, `tamable`, `.bbmodel`, `variants:`, `boss_bar:`) | Yes / Yes | Yes / Yes | Yes / Yes | Yes / Yes | Model wrappers (`1.21.1`) vs `EntityRenderState` (`1.21.3+`) + `TEMPT_RANGE` |
| `projectile` & `trade` | Yes / Yes | Yes / Yes | Yes / Yes | Yes / Yes | Adapted `WanderingTraderOffersBuilder` (`1.21.5` Fabric) |
| `feature` (`tree`, `patch`, `geode`) & `biome_modifier` | Yes / Yes | Yes / Yes | Yes / Yes | Yes / Yes | Fabric `BiomeModifications` vs NeoForge `neoforge:biome_modifier` JSON |
| `biome`, `dimension` (`skybox:`), `structure` (`.nbt`) | Partial / Partial | Partial / Partial | Partial / Partial | Yes / Yes | `dry_foliage_color` on `biome` emits on `1.21.5+` only |
| `packet`, `player_data`, `keybind`, `gui`, `overlay`, `events:` | Yes / Yes | Yes / Yes | Yes / Yes | Yes / Yes | Dedicated-server-safe `ModNetwork` + callbacks |
| `texture`, `material_set`, `variant_group`, `tag`, `data_map` | Yes / Yes | Yes / Yes | Yes / Yes | Yes / Yes | Offline PNG synthesis + loader-native fuel/compost/data-map emitters |
| `config:` (`common`, `server`, `client`) & `enabled_by` | Partial / Yes | Partial / Yes | Partial / Yes | Partial / Yes | Config UI is native on NeoForge; Fabric uses `/<mod_id>_config` client screen (see below) |
| `gamerule` & `command` (`subcommand`) | Partial / Partial | Partial / Partial | Partial / Partial | Partial / Partial | See `min`/`max` clamping and console `player` notes below |
| `lang <locale>:` | Yes / Yes | Yes / Yes | Yes / Yes | Yes / Yes | Emits `assets/<mod_id>/lang/<locale>.json` |

## Built-In Plugins (`[plugins]` in `kiln.toml`)

Optional third-party integrations are decoupled into built-in `KilnPlugin` emitters configured under `[plugins]` in `kiln.toml` (`kiln plugins` inspects status per target — see [Plugins & Writing a Plugin](/guides/plugins)):

| Integration | 1.21.1 Fabric | 1.21.1 NeoForge | 1.21.3 F / NF | 1.21.4 Fabric | 1.21.4 NeoForge | 1.21.5 Fabric | 1.21.5 NeoForge |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `jei` (`@JeiPlugin`, auto or `jei = true/false`) | Yes (`19.76.1.484`) | Yes (`19.76.1.484`) | **No** | Yes (`20.0.0.4`) | Yes (`20.0.0.4`) | Yes (`21.4.0.27`) | Yes (`21.4.0.27`) |
| `emi` (`@EmiEntrypoint`, auto or `emi = true/false`) | Yes (`1.1.24+1.21.1`) | Yes (`1.1.24+1.21.1`) | **No** | **No** | **No** | **No** | **No** |
| `modmenu` (`ModMenuApi`, `modmenu = true`) | Yes (`11.0.3`) | N/A (Fabric) | Yes (`12.0.1`) / N/A | Yes (`13.0.1`) | N/A (Fabric) | Yes (`14.0.2`) | N/A (Fabric) |

::: warning Skipped Integrations & Version Overrides
- If you set `jei = true` on `1.21.3` or `emi = true` on `1.21.3+`, Kiln compiles the target cleanly without emitting that optional compatibility class unless you supply a custom Maven override: `jei = { enabled = true, version = "..." }`.
- Setting `jei = false` or `emi = false` in `kiln.toml` disables the integration globally even if individual `recipe_type` blocks enable it.
:::

## Known Behavioral Nuances

1. **In-Game Config UI (`config:`):**
   - **NeoForge** wires `ConfigurationScreen::new` to the Mods → Config button automatically.
   - **Fabric** registers a `/<mod_id>_config` client command opening `ModConfigScreen` (with zero runtime dependencies). Enabling `modmenu = true` under `[plugins]` in `kiln.toml` also emits `<Mod>ModMenuCompat` implementing `ModMenuApi` so Mod Menu users get a working Config button automatically.
2. **GameRule `min` / `max` bounds:**
   - **Fabric** enforces `min`/`max` both at `/gamerule` validation time (`GameRuleFactory.createIntRule`) and when reading `gamerule.<id>`.
   - **NeoForge** has no vanilla bounded `IntegerValue.create` overload, so Kiln enforces `min`/`max` when hooks read `gamerule.<id>` via `ModGameRules.getInt(..., min, max)`.
3. **`dry_foliage_color` on custom `biome`:**
   - Emitted only on `1.21.5+` (ignored safely on `1.21.1`–`1.21.4`).
4. **Live Server Verification (`kiln test`):**
   - All 8 targets support both `--compile-only` and live headless server startup/smoke verification; release verification runs `--all --compile-only` across all 8 targets plus full live headless server checks on `1.21.1` & `1.21.5` (Fabric & NeoForge).
5. **No raw Java inline escape hatches:**
   - See [Limitations & FAQ](/reference/faq) for how to handle custom Mixins or unsupported Mojmap APIs.

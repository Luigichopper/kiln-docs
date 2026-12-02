# Changelog

Notable milestones leading up to Kiln `v0.1.0`.

## `v0.1.0` — Initial Public Beta Release Baseline

### Compiler & Target Matrix
- **8-Target Matrix:** Added full Mojmap codegen and Gradle project emission for **Fabric** and **NeoForge** across **Minecraft `1.21.1`, `1.21.3`, `1.21.4`, and `1.21.5`**.
- **Incremental Output:** Added file-hash change tracking so Gradle rebuilds only recompile files that changed.
- **Headless Server Smoke Harness (`kiln test`):** Added opt-in `KilnSmokeTest.java` generation, log fatal-error scanning, default gamerule assertions, subcommand tree checks, entity spawn/tick checks, and datapack load validation across dedicated servers.

### Language Capabilities
- **Items, Tools, Armor & Consumables:** Foods with `eat_time` / `Consumable` splits, `drink = true` + `returns = item ...` + `on finish_use`, `kind = shears`, smithing recipes, custom `potion` + `brewing:` mixes, and data-driven `enchantment`s.
- **Blocks & Machines:** Building variants (`slab`, `stairs`, `wall`, `fence`, `orientable`), `leaves`, `multiface`, `crop`, `door`, `trapdoor`, `button`, `pressure_plate`, `sapling`, custom `state:` properties + dynamic `light_level`, `EntityBlock` containers (`var`, `slots:`, `machine_recipes:`), and datapack `recipe_type` with automatic JEI (`1.21.1`, `1.21.4`, `1.21.5`) and EMI (`1.21.1`) plugins.
- **Fluids & Gases:** `fluid` declarations with viscosity drag, ambient cloud ticks, `is_gas = true` upward buoyancy, buckets, client tinting, and `on enter` / `on tick` / `on random_tick` hooks.
- **Entities, Models & Trades:** `mob` / `animal` / `tamable` bases (`breed_item`, `tame_item`, `grazes`, `baby_scale`), vanilla models (`like <mob>`), Blockbench `.bbmodel` rigs + keyframe animations, biome-aware dynamic `variants:`, `boss_bar:`, `projectile`s, and villager / wandering trader `trade`s.
- **Worldgen & Dimensions:** `ore_gen:`, `feature` (`tree` with weighted leaves, `patch`, `geode`), `biome_modifier`, custom `biome`s, custom `dimension`s + `skybox:`, and Jigsaw `structure`s compiled directly to gzipped `.nbt`.
- **Networking, GUI & HUD:** Dedicated-server-safe `packet`s (`CustomPacketPayload` + `StreamCodec`), auto-synced `player_data`, client `keybind`s, interactive `gui` screens, and conditional HUD `overlay`s.
- **Assets, Config, Commands & Translations:** Offline RGBA PNG compositor (`texture`), `material_set` + `variant_group`, `tag` + `data_map`, typed `common`/`server`/`client` `config:` with `enabled_by` resource conditions, NeoForge `ConfigurationScreen` & Fabric `/<mod_id>_config` UI, `command` / `subcommand`, bounded `gamerule`s, and `lang <locale>:`.
- **Tooling & Scaffolding:** `kiln init --template <minimal|full|worldgen>`, `kiln fmt`, `kiln doctor`, `kiln package`, `kiln watch`, and `kiln-lsp` + VS Code extension.

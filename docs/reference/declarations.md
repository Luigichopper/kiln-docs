# Declarations Index

Every top-level `.kiln` declaration supported by Kiln, with links to the corresponding guide.

| Declaration | Purpose | Guide |
| --- | --- | --- |
| `item <id>:` | Items, food & drinks (`returns`), tools, armor pieces, shears, hooks, recipes | [Items, Tools, Armor & Potions](/guides/items-and-gear) |
| `tier <id>:` | Tool material durability, mining speed, bonus damage, level, repair item | [Items, Tools, Armor & Potions](/guides/items-and-gear) |
| `armor <id>:` | Armor defense, toughness, enchantability, equipment layers | [Items, Tools, Armor & Potions](/guides/items-and-gear) |
| `effect <id>:` | Custom `MobEffect` with attributes, tick hook, and optional 18×18 icon | [Items, Tools, Armor & Potions](/guides/items-and-gear) |
| `potion <id>:` | Custom `Potion` with `effects:` and `brewing:` mixes | [Items, Tools, Armor & Potions](/guides/items-and-gear) |
| `enchantment <id>:` | Data-driven weapon/tool/armor enchantments and tags | [Items, Tools, Armor & Potions](/guides/items-and-gear) |
| `block <id>:` | Blocks (`cube`, `slab`, `stairs`, `wall`, `fence`, `orientable`, `leaves`, `multiface`, `crop`, `door`, `trapdoor`, `button`, `pressure_plate`, `sapling`), custom `state:`, `ore_gen:`, machines (`container:`, `machine_recipes:`) | [Blocks, States & Machines](/guides/blocks-and-machines) |
| `recipe_type <id>:` | Custom data-driven machine `RecipeType` + `RecipeSerializer` + JEI/EMI | [Blocks, States & Machines](/guides/blocks-and-machines) |
| `fluid <id>:` | Flowing liquids and upward-rising `is_gas` gases + buckets + hooks | [Fluids & Gases](/guides/fluids-and-gases) |
| `entity <id>:` | Mobs, `animal` / `tamable`, vanilla or `.bbmodel` models, `variants:`, `boss_bar:`, AI goals | [Entities, Models & Trades](/guides/entities-and-mobs) |
| `projectile <id>:` | Custom `ThrowableItemProjectile` entities with hit hooks | [Entities, Models & Trades](/guides/entities-and-mobs) |
| `trade <id>:` | Villager profession offers and wandering trader offers | [Entities, Models & Trades](/guides/entities-and-mobs) |
| `feature <id>:` | Worldgen `tree` (weighted leaves), `patch`, and `geode` features | [Worldgen, Biomes & Dimensions](/guides/worldgen) |
| `biome_modifier <id>:` | Inject features or mob spawns into biomes (supports `enabled_by`) | [Worldgen, Biomes & Dimensions](/guides/worldgen) |
| `biome <id>:` | Custom biomes (climate, sky/water/foliage colors, features, spawners) | [Worldgen, Biomes & Dimensions](/guides/worldgen) |
| `dimension <id>:` | Custom dimensions (`overworld`, `sky_islands`, `nether`, `end`, `caves`, `amplified`, `flat`) and `skybox:` | [Worldgen, Biomes & Dimensions](/guides/worldgen) |
| `structure_piece <id>:` | Inline ASCII or `.nbt` structure templates compiled to gzipped NBT | [Worldgen, Biomes & Dimensions](/guides/worldgen) |
| `processor_list <id>:` | Structure block replacement / decay rules | [Worldgen, Biomes & Dimensions](/guides/worldgen) |
| `template_pool <id>:` | Jigsaw template pools (`element(...)`, `empty(...)`, `fallback`) | [Worldgen, Biomes & Dimensions](/guides/worldgen) |
| `structure <id>:` | Jigsaw structures and deterministic `structure_set` spacing | [Worldgen, Biomes & Dimensions](/guides/worldgen) |
| `events:` | Global server lifecycle, player, combat, tick, and chat hooks | [Behavior Hooks & Global Events](/guides/hooks-and-events) |
| `packet <id>:` | Dedicated-server-safe `CustomPacketPayload` + `StreamCodec` (`c2s`/`s2c`/`both`) | [Networking, Player Data & UI](/guides/networking-and-gui) |
| `player_data <id>:` | Persistent, auto-synced per-player attachments | [Networking, Player Data & UI](/guides/networking-and-gui) |
| `keybind <id>:` | Client `KeyMapping` registration, cooldowns, and `on press(player):` | [Networking, Player Data & UI](/guides/networking-and-gui) |
| `gui <id>:` | Standalone interactive GUI screens (`image`, `label`, `bar`, `button`) | [Networking, Player Data & UI](/guides/networking-and-gui) |
| `overlay <id>:` | Conditional anchored in-game HUD overlays | [Networking, Player Data & UI](/guides/networking-and-gui) |
| `texture "<path>":` | Offline RGBA PNG compositor (`base`, `tint`, `hue_shift`, `brightness`, `layers:`) | [Textures, Variants & Data Maps](/guides/textures-and-variants) |
| `material_set <id>:` | Compile-time material catalogs (`vanilla:woods`, tags, custom `entry`) | [Textures, Variants & Data Maps](/guides/textures-and-variants) |
| `variant_group <id>:` | Compile-time `for <var> in ...:` expansion loops | [Textures, Variants & Data Maps](/guides/textures-and-variants) |
| `tag <ns:path>:` | Data tags (`block`, `item`, `entity`, `optional = true`) | [Textures, Variants & Data Maps](/guides/textures-and-variants) |
| `data_map <id>:` | Cross-loader fuels, compostables, oxidizables, waxables, and custom data maps | [Textures, Variants & Data Maps](/guides/textures-and-variants) |
| `config:` | Typed `common`/`server`/`client` TOML config, ranges, `enabled_by`, reload hooks | [Config, Commands & Translations](/guides/config-commands-and-lang) |
| `command <root>:` | Server Brigadier commands with permission level and typed `subcommand`s | [Config, Commands & Translations](/guides/config-commands-and-lang) |
| `gamerule <id>:` | Custom `bool`/`int` server gamerules (`gamerule.<id>` in hooks) | [Config, Commands & Translations](/guides/config-commands-and-lang) |
| `lang <locale>:` | Localized translation overrides (`assets/<mod_id>/lang/<locale>.json`) | [Config, Commands & Translations](/guides/config-commands-and-lang) |
| `tab <id>:` | Custom creative mode tabs | [Items, Tools, Armor & Potions](/guides/items-and-gear) |
| `sound <id>:` | Custom `SoundEvent` and `sounds.json` entries | [Behavior Hooks & Global Events](/guides/hooks-and-events) |
| `advancement <id>:` | Data-driven advancements (`has_item`, `consume_item`, `kill_entity`, `placed_block`) | [Items, Tools, Armor & Potions](/guides/items-and-gear) |
| `loot_inject <id>:` | Cross-loader vanilla loot table injections | [Worldgen, Biomes & Dimensions](/guides/worldgen) |

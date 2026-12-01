# Worldgen, Biomes & Dimensions

From simple ore generation and custom saplings to Jigsaw structures and floating sky-island dimensions with custom skyboxes, Kiln emits standard vanilla datapack JSON alongside Fabric & NeoForge worldgen hooks.

## Ore Generation (`ore_gen:`)

Attach `ore_gen:` directly inside a `block <id>:` declaration:

```kiln
block ruby_ore:
    name = "Ruby Ore"
    requires_tool = true
    mineable = pickaxe
    mining_level = iron
    drop = item ruby

    ore_gen:
        enabled_by = config.enable_ruby_ore
        vein_size = 6
        veins_per_chunk = 5
        height = -48..32
        distribution = trapezoid
        biomes = tag minecraft:is_overworld
        deepslate = true
```

## Features, Saplings & Biome Modifiers

Declare reusable `configured_feature` + `placed_feature` pairs with `feature <id>:`, bind trees to `sapling` blocks, and inject them into biomes with `biome_modifier <id>:`:

```kiln
block ruby_sapling:
    name = "Ruby Sapling"
    kind = sapling
    tree = feature ruby_tree
    texture = "block/ruby_block"
    tab = natural_blocks

feature ruby_tree:
    kind = tree
    trunk = block minecraft:oak_log
    leaves = [block ruby_leaves, block minecraft:snow_block]
    trunk_placer = straight
    foliage_placer = blob
    base_height = 4

    placement:
        rarity = 16
        surface = true

feature ruby_patch:
    kind = patch
    block = block ruby_lichen
    floor = block minecraft:stone
    tries = 32

    placement:
        rarity = 10
        surface = true

feature ruby_geode:
    kind = geode
    inner = block ruby_block
    alternate_inner = block ruby_ore
    middle = block minecraft:calcite
    outer = block minecraft:smooth_basalt

    placement:
        rarity = 32
        surface = false
        min_y = -48
        max_y = 20

biome_modifier ruby_overworld_worldgen:
    biomes = tag minecraft:is_overworld
    step = vegetal_decoration
    features = [feature ruby_tree, feature ruby_patch]
    enabled_by = config.enable_ruby_ore
```

- `feature` (`kind = tree`) supports multi-block `leaves = [...]` lists emitted via `weighted_state_provider`.
- `biome_modifier` also supports `spawns:` blocks alongside or instead of `features`.

## Custom Biomes & Dimensions (`biome`, `dimension`)

Declare data-driven biomes (`temperature`, `downfall`, `effects:`, `features:`, `spawners:`, `tags:`) and dimensions (`layout = overworld | sky_islands | nether | end | caves | amplified | flat`) with optional `skybox:` `DimensionSpecialEffects`:

```kiln
biome ruby_highlands:
    name = "Ruby Highlands"
    temperature = 0.65
    downfall = 0.75
    has_precipitation = true

    effects:
        sky_color = 0xE86FA2
        fog_color = 0xF299BE
        water_color = 0xD92B6B
        water_fog_color = 0x6B0F30
        grass_color = 0xE04F80
        foliage_color = 0xC9386B
        dry_foliage_color = 0xA32952
        particle = particle(cherry_leaves, chance = 0.015)

dimension ruby_skies:
    name = "Ruby Skies"
    layout = sky_islands
    has_skylight = true
    natural = true
    bed_works = true

    biomes:
        biome ruby_highlands, temperature = 0.4, humidity = 0.3

    skybox:
        sky_type = overworld
        cloud_height = 200.0
        has_ground = false
        fog_color = 0xE87BA6
        sunrise_color = 0xFF4D88
        thick_fog = false
```

Use `teleport_dimension(player, ruby_skies, toggle = true)` inside hooks to teleport players across dimensions safely (building a fallback landing platform over empty sky-island voids).

## Jigsaw Structures (`structure_piece`, `processor_list`, `template_pool`, `structure`)

Kiln compiles inline ASCII `palette:` / `jigsaw:` / `layers:` templates (or external `file = "structures/..."` `.nbt` files) directly into RFC 1952 gzipped Minecraft structure `.nbt` binaries:

```kiln
structure_piece ruby_shaft_vault:
    palette:
        "#" = block minecraft:deepslate_bricks
        "R" = block ruby_block
        "C" = block minecraft:chest
    jigsaw:
        "S" = jigsaw(facing = south, name = "shaft", target = "shaft", pool = ruby_shaft_corridors)
    layers:
        0:
            "###"
            "###"
            "###"
        1:
            "#R#"
            "#C#"
            "#S#"
        2:
            "###"
            "###"
            "###"

template_pool ruby_shaft_starts:
    fallback = minecraft:empty
    elements:
        element(ruby_shaft_hub, weight = 1, processors = ruby_mineshaft_decay, projection = rigid)

structure ruby_mineshaft:
    start_pool = ruby_shaft_starts
    size = 6
    max_distance_from_center = 64
    biomes = tag minecraft:is_overworld
    step = underground_structures
    terrain_adaptation = bury
    start_height = -32..8
    spacing = 28
    separation = 10
```

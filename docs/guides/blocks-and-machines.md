# Blocks, States & Machines

Kiln covers everything from decorative building sets to stateful redstone blocks, crops, foliage, custom `EntityBlock` machines, and data-driven machine recipe types with automatic JEI/EMI integration.

## Block Kinds & Textures

Set `kind = <kind>` on any `block <id>:` declaration:

| Category | Supported `kind` values |
| --- | --- |
| Building | `cube` (default), `slab`, `stairs`, `wall`, `fence`, `orientable` |
| Foliage & Ground | `leaves`, `multiface`, `crop`, `sapling` |
| Redstone & Doors | `door`, `trapdoor`, `button`, `pressure_plate` |

For `slab`, `stairs`, `wall`, `fence`, `door`, `trapdoor`, `button`, and `pressure_plate`, Kiln automatically generates matching blockstates, multi-part/parented models, double-slab/door loot tables, tags (`minecraft:walls`, `minecraft:fences`, `minecraft:saplings`, etc.), and `block_set` sounds/materials (`oak`, `iron`, `stone`, `crimson`, etc.).

```kiln
block ruby_leaves:
    name = "Ruby Leaves"
    kind = leaves
    tab = building_blocks
    tint = foliage
    texture = "minecraft:block/oak_leaves"
    hardness = 0.2
    resistance = 0.2
    sound = grass
    map_color = red
    drop = item ruby_apple

    on animate_tick(pos):
        if chance(15%):
            particle(cherry_leaves, count = 1)
            dust_particle(0xE0115F, size = 0.6, count = 1)
```

- `tint` accepts `foliage` (biome-colored), `grass`, or a constant hex RGB color like `0xFF3366`, generating client block & item color providers across both Fabric and NeoForge.
- `textures:` supports per-face mapping (`all`, `top`, `bottom`, `side`, `front`) for `cube_bottom_top` and `orientable` blocks.

## Custom Block States (`state:`) & Dynamic Light

Declare boolean or integer-range blockstate properties inside `state:`, mutate them with `set_state(prop, value)`, and compute dynamic `light_level` expressions:

```kiln
block ruby_lamp:
    name = "Ruby Lamp"
    kind = cube
    tab = redstone_blocks
    texture = "block/ruby_block"
    hardness = 3.0
    resistance = 6.0

    state:
        lit = false
        charge = 0..3

    light_level = charge * 5

    on use(player):
        if charge < 3:
            set_state(charge, charge + 1)
            set_state(lit, true)
        else:
            set_state(charge, 0)
            set_state(lit, false)

    on animate_tick(pos):
        if lit and chance(25%):
            particle(snowflake, count = 1)
```

Kiln generates the `StateDefinition` (`BooleanProperty`, `IntegerProperty`), default blockstate, valid blockstate variants JSON, and `lightLevel(state -> ...)` evaluator automatically.

## Machines, Containers & NBT State

Add `var` fields, a `container:` UI, and `machine_recipes:` (or `on tick`) to turn a block into a full `EntityBlock` with persistent NBT state, menu networking, item drops on break, and a procedural inventory screen:

```kiln
block ruby_smelter:
    name = "Ruby Smelter"
    kind = orientable
    tab = functional_blocks
    textures:
        top = "block/ruby_block"
        bottom = "block/ruby_block"
        side = "block/ruby_block"
        front = "block/ruby_ore"

    var progress: int = 0
    var max_progress: int = 100

    container:
        title = "Ruby Smelter"
        slots:
            0: input(30, 35)
            1: input(56, 35)
            2: output(116, 35)
        progress_bar = (79, 35)
        overlays:
            image("gui/ruby_emblem", x = 8, y = 8, width = 16, height = 16)
            bar(x = 8, y = 27, width = 16, height = 4, fill = container_progress, color = 0xE0115F, background = 0x373737)

    machine_recipes:
        (item ruby, item minecraft:iron_ingot) -> item ruby_heart, count = 1, time = 5 seconds

    on tick(level, pos):
        if progress > 0:
            particle(flame, count = 1)
```

## Custom Recipe Types (`recipe_type`) & Auto JEI / EMI

For datapack-extensible workstations (including optional bucket-fillable `fluid_input` tanks), declare a top-level `recipe_type <id>:` linked to your machine block:

```kiln
recipe_type alloy_smelting:
    name = "Ruby Alloy Smelting"
    workstation = block ruby_smelter
    fluid_input = true
    default_cook_time = 5 seconds
    jei = true
    emi = true

    recipes:
        molten_ruby_block:
            ingredients = [item ruby, item minecraft:obsidian]
            fluid_input = (fluid minecraft:lava, 250)
            cook_time = 6 seconds
            experience = 2.0
            output = item ruby_block
            count = 1
```

Kiln generates:
1. `ModRecipes.java` + `<Type>Recipe.java` (`RecipeType`, `RecipeSerializer` with `MapCodec` & `StreamCodec`).
2. Recipe JSONs under `data/<mod_id>/recipe/<type>/<id>.json` so datapacks and third-party mods can add recipes too.
3. Optional `@JeiPlugin` / `@EmiEntrypoint` integration positioned from the workstation's `container:` slot and progress bar coordinates (where supported by the target MC version).

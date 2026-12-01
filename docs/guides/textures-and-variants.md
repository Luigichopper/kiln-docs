# Textures, Variants & Data Maps

Kiln ships an offline RGBA PNG compositor (`texture`), compile-time variant generators (`material_set` + `variant_group`), `tag` merging, and cross-loader `data_map` registrations.

## Compile-Time Texture Compositor (`texture`)

Declare generated PNG textures right alongside your items and blocks:

```kiln
texture "item/ruby_shears":
    base = minecraft:item/shears
    tint = 0xE0115F

texture "block/custom_planks":
    base = minecraft:block/oak_planks
    hue_shift = 145
    brightness = 1.15
    layers:
        border(color = 0xE0115F, width = 1)
        overlay("minecraft:block/glass", alpha = 0.35, blend = screen)
```

### Supported `base` Sources

- `procedural:wood_planks`, `procedural:stone`, `procedural:bricks`, `procedural:metal`, `procedural:gem`
- Solid hex fill (`0xRRGGBB`)
- Local PNGs in `assets/textures/...`
- Previously declared `texture "..."` paths (chained compositing)
- Vanilla `minecraft:...` textures or external modded `<namespace>:...` textures (resolved automatically from `external_assets/<ns>/textures/`, `mods/*.jar`, `libs/*.jar`, `resourcepacks/*.zip`, and local Gradle Minecraft JAR caches)

### Compositing Tips

- Use **`tint = 0xRRGGBB`** (multiplicative RGB) over grayscale bases like `procedural:*`, `stone`, or white wool.
- Use **`hue_shift = <degrees>`** + **`brightness = <f32>`** when recoloring already-colored vanilla textures like `minecraft:block/oak_planks`.
- Stack `layers:` bottom-to-top using `overlay(<path_or_ns:path>, tint = ..., alpha = 0.0..1.0, blend = normal|multiply|screen|add)`, `border(color = 0x..., width = 1..16)`, and `tint(0x...)`.

## Compile-Time Metaprogramming (`material_set` & `variant_group`)

Expand families of blocks, items, textures, recipes, and tags without runtime loops using `material_set` and `variant_group`:

```kiln
material_set ornate_wood_set:
    include = vanilla:woods
    entry ruby_gilded:
        name = "Ruby Gilded"
        plank = item ruby_block
        color = 0xB81D4E
        flammable = false
        burn_time = 0
        sound = amethyst
        map_color = crimson_stem
        optional = false

variant_group ornate_fences:
    for mat in ornate_wood_set:
        where = mat.id == "oak" or mat.id == "crimson" or mat.id == "ruby_gilded"
        texture "block/{mat.id}_ornate_fence":
            base = procedural:wood_planks
            tint = mat.color
            layers:
                border(color = 0xE0115F, width = 1)
        block "{mat.id}_ornate_fence":
            name = "{mat.name} Ornate Fence"
            kind = fence
            sound = mat.sound
            map_color = mat.map_color
            mineable = axe
            flammable = mat.flammable
            fuel_time = mat.burn_time
            textures:
                all = "block/{mat.id}_ornate_fence"
            tags:
                tag minecraft:wooden_fences
```

Built-in sets include `vanilla:woods`, `vanilla:stones`, `vanilla:colors`, and `vanilla:metals`, or loop directly over tags with `for mat in tag <ns:path>:`.

## Tags & Cross-Loader `data_map`s

- Top-level `tag <namespace:path>:` merges entries (`item`, `block`, `entity`, plus `optional = true`) with Kiln's auto-generated tags (`walls`, `fences`, `saplings`, `mineable/*`).
- `flammable` and `fuel_time` / `compost_chance` work inline on blocks/items, while `data_map <id>:` lets you emit bulk `furnace_fuels`, `compostables`, `oxidizables`, `waxables`, `monster_room_mobs`, or custom NeoForge/Fabric data maps cleanly.

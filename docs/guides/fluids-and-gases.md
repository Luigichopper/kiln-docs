# Fluids & Gases

A `fluid <id>:` declaration generates a full cross-loader custom fluid (`Source` + `Flowing` classes, `LiquidBlock`, registry entries, optional bucket item, client tinting, and translucent render layers) using Mojmap Fabric API and NeoForge `FluidType`.

## Flowing Liquids & Buoyant Gases

Set `is_gas = true` for upward-rising gases that dissipate bottom-up, spread horizontally when blocked by a ceiling, give entities upward buoyancy with fall-damage reset, and emit rising cloud particles:

::: code-group
```kiln [Molten Liquid]
fluid liquid_ruby:
    name = "Liquid Ruby"
    tab = ingredients
    color = 0xE0115F
    viscosity = 1800
    density = 1800
    temperature = 650
    light_level = 6
    tick_delay = 12
    drop_off = 2
    infinite = false
    bucket = true

    on enter(entity, pos):
        play_sound(entity.generic.splash)
        add_effect(regeneration, duration = 3 seconds, level = 0)

    on tick(entity, pos):
        heal(entity, 1)

    on random_tick(pos):
        particle(flame, count = 2)
```
```kiln [Rising Gas]
fluid ruby_vapor:
    name = "Ruby Vapor"
    tab = ingredients
    color = 0xFF6B9D
    is_gas = true
    viscosity = 400
    light_level = 4

    on enter(entity, pos):
        add_effect(levitation, duration = 2 seconds, level = 1)
```
:::

## Fluid Properties

| Property | Default | Effect |
| --- | --- | --- |
| `color` | `0x3F76E4` | RGB tint for fluid surface + `<id>_bucket` |
| `viscosity` | `1000` | NeoForge `FluidType` viscosity, default tick delay, and movement drag (`> 1000`) |
| `density` | `1000` / `-1000` | Positive for liquids, negative for gases |
| `temperature` | `300` | Kelvin temperature on `FluidType` |
| `is_gas` | `false` | Enables upward flow, ceiling spread, buoyancy, and omits `minecraft:water` tag |
| `light_level` | `0` | Light emission (`0..15`) |
| `tick_delay`, `drop_off`, `slope_distance` | derived | Flow tick speed, level drop per block, and horizontal search distance |
| `infinite` | `false` | `canConvertToSource` behavior (`Level` in `1.21.1` vs `ServerLevel` in `1.21.3+`) |
| `translucent` | `true` | Registers translucent fluid render layer on client |
| `bucket` | `true` | Generates `<id>_bucket` item (`minecraft:water_bucket` base + tint) |
| `still_texture`, `flowing_texture` | water sprites | Custom still and flowing texture locations |

## Fluid Hooks

- `on enter(entity, pos):` — runs once (per-entity debounced) when an entity enters the fluid block.
- `on tick(entity, pos):` — runs every server tick while an entity stands inside the fluid.
- `on random_tick(pos):` — enables random ticking on the fluid (`FlowingFluid.randomTick`).

Kiln automatically handles the `BlockBehaviour.entityInside` 4-arg (`1.21.1`–`1.21.4`) vs 5-arg `InsideBlockEffectApplier` (`1.21.5+`) signature split.

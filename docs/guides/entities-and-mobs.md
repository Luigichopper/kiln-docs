# Entities, Models & Trades

Kiln supports vanilla-modeled mobs, custom Blockbench `.bbmodel` rigs with keyframe animations, animals and tamables, biome-aware dynamic variants, boss bars, ranged projectiles, and villager / wandering trader offers.

## Living Mobs, Animals & Tamables

Use `base = mob | animal | tamable` to inherit from `PathfinderMob`, `Animal`, or `TamableAnimal`:

```kiln
entity ruby_fox:
    name = "Ruby Fox"
    base = tamable
    category = creature
    size = 0.6 x 0.7
    model = like wolf
    texture = "entity/ruby_crystal.png"
    breed_item = item ruby_apple
    tame_item = item ruby
    grazes = true
    baby_scale = 0.55

    attributes:
        max_health = 16
        movement_speed = 0.3
        attack_damage = 3

    goals:
        1: float
        2: wander(speed = 0.8)
        3: look_at(player, range = 6)

    spawn_egg:
        colors = (0xD02040, 0xFFE8EC)
        tab = spawn_eggs

    on tick:
        if world.biome_temperature < 0.2 and (world.can_snow_at(pos) or in_biome_tag(tag minecraft:is_taiga)):
            particle(snowflake, count = 1)
```

- `grazes = true` attaches `EatBlockGoal` and synchronizes grazing state.
- `baby_scale` scales baby renders consistently across both `1.21.1` (`entity.isBaby()`) and `1.21.3+` (`state.isBaby`).
- For `1.21.3+`, Kiln automatically registers `Attributes.TEMPT_RANGE` whenever tempting/animal goals are present.

## Blockbench `.bbmodel` Rigs, Animations & Boss Bars

Place `.bbmodel` files inside `assets/models/` and reference them with `model = "models/<name>.bbmodel"`. Kiln parses cube geometry, hierarchy, pivots, and keyframe `"animations"` directly into Mojmap `ModelLayerLocation` + `AnimationDefinition` classes.

```kiln
entity ruby_crystal:
    name = "Ruby Crystal"
    category = creature
    size = 0.6 x 1.2
    flying = true
    immune_to_fall = true
    model = "models/ruby_crystal.bbmodel"
    texture = "entity/ruby_crystal.png"
    var awakened: bool = false

    goals:
        1: float
        2: ranged_attack(projectile = ruby_bolt, speed = 0.8, interval = 2 seconds, range = 16)
        3: wander(speed = 0.7)

    boss_bar:
        color = red
        style = notched_10

    renderer:
        glow = "entity/ruby_crystal_glow.png"

    variants:
        variant awakened_form:
            condition = awakened or has_target
            model = "models/ruby_crystal_awakened.bbmodel"
            texture = "entity/ruby_crystal_awakened.png"
            glow = "entity/ruby_crystal_glow.png"
            scale = 1.25
```

## Dynamic Variants (`variants:`)

Entities can dynamically swap `model` (vanilla `like ...` or secondary `.bbmodel`), `texture`, emissive `glow` (`RenderType.eyes`), and `scale` at render time based on synced `var` state, `has_target`, `health_ratio`, `hurt_time`, `named("...")`, `in_dimension(...)`, `in_biome(...)`, `in_biome_tag(...)`, `world.biome_temperature`, or `world.is_night`.

## Spawn Rules, Boss Bars, Projectiles & Hooks

- `spawn:` emits Fabric `BiomeModifications.addSpawn` / NeoForge `neoforge:add_spawns` plus `SpawnPlacements` (`condition = light_level <= 7 and y < 64`).
- `projectile <id>:` generates a `ThrowableItemProjectile` subclass usable with `shoot(<id>)` or `ranged_attack(projectile = <id>, ...)`.
- Entity lifecycle hooks include `on spawn`, `on interact(player)`, `on attack(target)`, `on kill(target)`, `on target(target)`, `on hurt(source, amount)`, `on death(source)`, `on fall(distance)`, and `on tick`.

## Villager & Wandering Trader Trades (`trade`)

Register trades with `trade <id>:` targeting any vanilla villager `profession` (or `wandering_trader` with `rarity = common | rare`):

```kiln
trade farmer_ruby_apple:
    profession = farmer
    level = 1
    cost_a = item minecraft:emerald * 2
    give = item ruby_apple * 1
    max_uses = 12
    xp = 2
    price_multiplier = 0.05
```

Kiln lowers trades to `TradeOfferHelper` (`1.21.1`–`1.21.5` Fabric, including `WanderingTraderOffersBuilder` on `1.21.5`) and `VillagerTradesEvent` / `WandererTradesEvent` (NeoForge).

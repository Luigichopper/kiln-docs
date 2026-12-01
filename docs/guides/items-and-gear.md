# Items, Tools, Armor & Potions

Kiln handles item registration, tooltips, food & drink components (`1.21.1` vs `1.21.3+`), shears, tools, armor sets, potions, brewing mixes, enchantments, and all vanilla recipe types across every target.

## Basic Items & Food / Drinks

An `item <id>:` block uses the texture at `assets/textures/item/<id>.png` (or a generated `texture "item/<id>":` block) by default:

```kiln
item ruby_nectar:
    name = "Ruby Nectar"
    tab = food_and_drinks
    max_stack_size = 16
    rarity = uncommon

    food:
        nutrition = 4
        saturation = 0.8
        always_edible = true
        eat_time = 1.6 seconds
        drink = true
        returns = item minecraft:glass_bottle

        effects:
            regeneration, level = 1, duration = 6 seconds

    on finish_use(entity):
        heal(entity, 4)
        particle(heart, count = 4)
```

::: info Cross-Version Emission
- On **1.21.1**, `food:` emits `FoodProperties` with inline `eat_seconds`, `usingConvertsTo`, and effect lists.
- On **1.21.3+**, `eat_time`, `drink = true` (`Consumables.defaultDrink()`), and effects automatically lower to `Consumable` data components paired with `props.food(foodProps, consumable)`.
:::

## Tools & Custom Shears

Declare a shared `tier <id>:` once, then reference it from tools (`sword`, `pickaxe`, `axe`, `shovel`, `hoe`):

```kiln
tier ruby_tier:
    durability = 1200
    mining_speed = 8.0
    attack_damage_bonus = 3.5
    mining_level = diamond
    enchantability = 16
    repair_item = item ruby

item ruby_pickaxe:
    name = "Ruby Pickaxe"
    kind = pickaxe
    tier = ruby_tier
    tab = tools_and_utilities
```

For custom shears, set `kind = shears` and optional `durability`:

```kiln
item ruby_shears:
    name = "Ruby Shears"
    kind = shears
    durability = 512
    tab = tools_and_utilities

    recipe smithing:
        template = item minecraft:netherite_upgrade_smithing_template
        base = item minecraft:shears
        addition = item ruby
```

## Armor Sets & Equipment Assets

Declare an `armor <id>:` material with per-slot defense and reference it on `helmet`, `chestplate`, `leggings`, and `boots` items:

```kiln
armor ruby:
    durability_multiplier = 30
    enchantability = 16
    equip_sound = item.armor.equip_diamond
    toughness = 2.0
    knockback_resistance = 0.0
    repair_item = item ruby
    defense:
        helmet = 3
        chestplate = 8
        leggings = 6
        boots = 3

item ruby_helmet:
    name = "Ruby Helmet"
    kind = helmet
    armor = ruby
    tab = combat
```

Kiln automatically adapts `Holder<ArmorMaterial>` (`1.21.1`), plain `ArmorMaterial` + `models/equipment/<id>.json` (`1.21.3`), `equipment/<id>.json` + `ResourceKey<EquipmentAsset>` (`1.21.4`), and `Item.Properties.humanoidArmor(...)` (`1.21.5`).

## Custom Effects, Potions & Brewing

Declare custom status effects with `effect <id>:` (including an optional 18×18 `icon = "<texture_path>"` HUD sprite) and custom potions with `potion <id>:`:

```kiln
effect ruby_blessing:
    name = "Ruby Blessing"
    category = beneficial
    color = 0xE0115F
    tick_interval = 1 second
    icon = "item/ruby_heart"

    attributes:
        attack_damage = 2.0

    on tick(entity, amplifier):
        particle(heart, count = 2)

potion ruby_vitality:
    name = "Ruby Vitality"

    effects:
        regeneration, level = 1, duration = 20 seconds

    brewing:
        from = potion minecraft:awkward
        ingredient = item ruby
```

## Enchantments

Data-driven `enchantment <id>:` declarations emit `data/<mod_id>/enchantment/<id>.json` and add the enchantment to `non_treasure.json` or `treasure.json`:

```kiln
enchantment ruby_edge:
    name = "Ruby Edge"
    supported_items = tag minecraft:enchantable/weapon
    max_level = 3
    slots = [mainhand]

    effects:
        damage(base = 1.5, per_level = 1.0)
        ignite(base = 4.0, per_level = 2.0)
        apply_effect(ruby_blessing, duration = 4 seconds, level = 0)
        attribute(attack_damage, base = 0.5, per_level = 0.5)
```

## Crafting, Smelting & Smithing Recipes

Items and blocks accept inline `recipe <kind>:` sections supporting:
- `shaped` (`pattern:` + `key:`)
- `shapeless` (`ingredients = [...]`)
- `smelting`, `blasting`, `smoking`, `campfire` (`ingredient = ...`, `xp`, `time`)
- `stonecutting` (`ingredient = ...`, `count`)
- `smithing` (`template = ...`, `base = ...`, `addition = ...`)

Kiln emits object ingredients (`{"item": "..."}`) on `1.21.1` and flat string ingredients on `1.21.3+` automatically.

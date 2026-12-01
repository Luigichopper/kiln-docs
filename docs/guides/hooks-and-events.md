# Behavior Hooks & Global Events

Kiln uses a shared, statically typed hook language across items, blocks, entities, fluids, projectiles, global server `events:`, GUI button handlers, packet handlers, keybinds, and `command` / `subcommand` bodies.

## Control Flow, Locals & Predicates

Inside any hook, you can declare typed local variables with `let`, branch with `if` / `elif` / `else`, read `config.<key>` or `gamerule.<id>`, and query entity or world state:

```kiln
on use(player):
    let boost = player.is_sneaking and world.is_day
    if boost and chance(25%):
        heal(player, 6.0)
        cooldown(3 seconds)
```

### Useful Built-In Queries

| Category | Examples |
| --- | --- |
| World | `world.is_day`, `world.is_night`, `world.is_raining`, `world.is_thundering`, `world.time`, `world.biome_temperature`, `world.can_snow_at(pos)` |
| Location & Biome | `in_biome(<biome>)`, `in_biome_tag(tag <ns:path>)`, `in_dimension(<dim>)`, `pos.offset(dx, dy, dz)` |
| Player / Entity | `player.is_sneaking`, `is_sprinting`, `is_in_water`, `is_on_fire`, `is_creative`, `is_on_ground`, `health`, `max_health`, `health_ratio`, `y`, `food_level`, `xp_level`, `named("...")`, `has_target` |
| Inventories & Data | `has_item(player, item <id>)`, `player_data(player, <key>)`, `chance(25%)`, `random_int(min, max)` |
| Config & Rules | `config.<key>`, `config.<scope>.<key>`, `gamerule.<id>` |

## Built-In Actions

- **Combat & Status:** `damage(...)`, `heal(target, amount)`, `add_effect(...)`, `remove_effect(...)`, `clear_effects(target)`, `ignite(target, duration)`, `knockback(target, strength)`, `feed(target, food = ..., saturation = ...)`, `give_xp(target, amount)`
- **Movement & Projectiles:** `set_velocity(target, x, y, z)`, `launch(target, up = ..., forward = ...)`, `teleport(target, to = pos)`, `teleport_dimension(player, <dim>, toggle = true)`, `mount(rider)`, `transform(entity <id>)`, `shoot(<projectile>)`
- **World & Feedback:** `particle(name, count = ...)`, `dust_particle(color, size = ..., count = ...)`, `play_sound(...)`, `message(target, text)`, `actionbar(target, text)`, `broadcast(text)`, `explode(at = pos, power = ..., fire = ...)`, `lightning(at = pos)`, `break_block(at = pos, drop = true)`, `world.drop(item <id>, at = pos)`, `set_time(ticks)`, `set_weather(clear|rain|thunder, duration = ...)`
- **Item, State & UI:** `consume(count)`, `damage_item(amount)`, `cooldown(duration)`, `set_state(prop, value)`, `open_gui(player, <gui_id>)`, `set_player_data(...)`, `add_player_data(...)`, `send_packet(...)`

## Global Events (`events:`)

Subscribe to server-wide gameplay events cleanly without registering Fabric callbacks vs NeoForge `EVENT_BUS` listeners by hand:

```kiln
events:
    on player_join(player):
        if not has_item(player, item ruby_heart):
            actionbar(player, "RubyMod active - craft a Ruby Heart for the Ruby Codex!")

    on block_break(player, pos):
        if player.is_sneaking and world.is_day:
            give_xp(player, 2)

    on living_hurt(entity, source):
        if source.is_player and entity.health < 4.0:
            launch(entity, up = 0.45, forward = 0.25)

    on world_tick():
        if world.is_raining and world.time > 23900:
            set_weather(clear, duration = 20 seconds)
```

Supported global event names: `player_join`, `player_leave`, `player_respawn`, `player_tick`, `dimension_change`, `block_break`, `right_click_block`, `right_click_item`, `attack_entity`, `interact_entity`, `living_hurt`, `living_death`, `entity_spawn`, `world_tick`, `server_tick`, `player_wake`, `chat`, and `on_config_reload`.

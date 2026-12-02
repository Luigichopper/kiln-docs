# Config, Commands & Translations

Kiln includes typed multi-scope TOML configs, config-gated content, auto-generated config screens, Brigadier commands, custom gamerules, and multi-language translation files.

## Typed Multi-Scope Config (`config:`) & Gating (`enabled_by`)

Organize settings under `common:`, `server:`, and `client:` sections with optional `range(min, max)`, `comment`, and live `on_config_reload:` hooks:

```kiln
config:
    common:
        enable_ruby_ore = true
        blasting_time:
            default = 5 seconds
            range(20 ticks, 2 minutes)
            comment = "Ticks required to blast ruby ore into rubies."

    server:
        explosion_power:
            default = 1.5
            range(0.5, 6.0)
            comment = "Explosion radius when triggered."

    client:
        show_ruby_tooltips = true

    on_config_reload:
        broadcast("RubyMod configuration reloaded!")
```

Any `common` boolean key can gate recipes, ore generation, `biome_modifier`s, entity spawns, loot injections, structures, or creative tab items using `enabled_by = config.<key>`. Kiln emits `neoforge:conditions` on NeoForge and Fabric resource conditions + runtime checks so disabled features do not break worldgen or datapacks.

### Auto-Generated Config Screens

Whenever `config:` is declared:
- **NeoForge** registers `IConfigScreenFactory` (`ConfigurationScreen::new`) on a client-dist `@Mod` class alongside `<mod_id>.configuration.*` keys in `en_us.json`, making the Mods → Config button work automatically.
- **Fabric** generates a zero-dependency vanilla `ModConfigScreen` (`extends Screen` with boolean toggles, clamped `-`/`+` number steppers, string `EditBox` inputs, and automatic `ModConfig.save()`) opened in-game via the `/<mod_id>_config` client command. Adding `modmenu = true` under `[plugins]` in `kiln.toml` also registers a Mod Menu config screen entrypoint automatically (see [Plugins & Writing a Plugin](/guides/plugins)).

## Custom GameRules (`gamerule`) & Brigadier Commands (`command`)

Declare server gamerules (`type = bool | int`) and read them inside hooks with `gamerule.<id>`:

```kiln
gamerule ruby_storms:
    name = "Ruby Lightning Storms"
    description = "Allows /rubymod smite to summon lightning strikes."
    type = bool
    default = true
    category = misc

gamerule ruby_bonus_xp:
    name = "Ruby Bonus XP"
    type = int
    default = 5
    min = 0
    max = 100
    category = player

command rubymod:
    permission = 2

    subcommand heal(target: player, amount: float):
        heal(target, amount)
        message(target, "Restored by RubyMod!")

    subcommand smite(at: pos, note: string):
        if gamerule.ruby_storms:
            lightning(at = at)
            message(player, note)
            broadcast(note)

    subcommand reward(target: player):
        give_xp(target, gamerule.ruby_bonus_xp)
```

::: info Cross-Loader Consistency & Null Safety
- When `min` or `max` is set on an `int` gamerule, Kiln clamps values on read via `ModGameRules.getInt(..., min, max)` so bounds are enforced identically on NeoForge and Fabric.
- Inside subcommands invoked from a server console or command block (`player == null`), `message(player, ...)` automatically falls back to `source.sendSystemMessage(...)`.
- Supported `subcommand` parameter types: `player`, `int`, `float`, `string`, `pos`.
:::

## Multi-Language Localization (`lang`)

Kiln builds `en_us.json` automatically from every declaration's `name`, subtitles, containers, and gamerules. Add additional locales (or override `en_us` entries) with `lang <locale>:`:

```kiln
lang es_es:
    entries:
        item ruby = "Rubi"
        block ruby_block = "Bloque de Rubi"
        entity ruby_fox = "Zorro de Rubi"
        gamerule.ruby_storms = "Tormentas de Rubi"
```

Supported typed keys inside `entries:` include `item <id>`, `block <id>`, `entity <id>`, `fluid <id>`, `biome <id>`, `potion <id>`, `gamerule.<id>`, `config.<id>`, `effect.<id>`, or any quoted `"raw.lang.key"`.

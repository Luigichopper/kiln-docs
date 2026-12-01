# Networking, Player Data & UI

Kiln generates dedicated-server-safe networking (`CustomPacketPayload` + `StreamCodec`), auto-synced persistent `player_data`, client `keybind`s, custom interactive `gui` screens, and anchored in-game HUD `overlay`s.

## Auto-Synced `player_data`, Custom `packet`s & `keybind`s

`player_data <id>:` lowers to Fabric `AttachmentRegistry` or NeoForge `AttachmentType` with `Codec` persistence, clamping (`min`/`max`), death behavior (`copy_on_death`), and automatic client synchronization (`SyncPlayerDataPayload`):

```kiln
player_data ruby_charge:
    type = int
    default = 0
    min = 0
    max = 100
    sync = self
    persist = true
    copy_on_death = true

packet ruby_dash:
    side = c2s
    fields:
        power: float
        boost: bool

    on receive(player):
        if player_data(player, ruby_charge) >= 25:
            add_player_data(player, ruby_charge, -25)
            launch(player, up = 0.35, forward = power)
            play_sound("entity.breeze.wind_burst", volume = 0.8, pitch = 1.2)
            if boost:
                add_effect(speed, to = player, duration = 2 seconds, amplifier = 0)
            send_packet_near(ruby_pulse, at = pos, radius = 24, origin = pos, note = "Ruby Surge!")
        else:
            actionbar(player, "Need 25 Ruby Charge")

keybind ruby_dash_key:
    name = "Ruby Dash"
    category = "Ruby Mod"
    key = R
    cooldown = 2 seconds

    on press(player):
        send_packet_server(ruby_dash, power = 1.35, boost = true)
```

Supported packet field types are `bool`, `int`, `float`, `string`, `pos` (`BlockPos`), and `uuid` (`UUID`), across `side = c2s`, `s2c`, or `both`.

::: tip Dedicated-Server Safety
Kiln keeps `ModNetwork.java` completely free of `net.minecraft.client.*` imports by bridging client handlers through callbacks bound inside `<Mod>Client.java`.
:::

## Custom GUI Screens (`gui`) & HUD Overlays (`overlay`)

Build standalone screens opened with `open_gui(player, <id>)` and conditional HUD overlays rendered above the hotbar:

```kiln
gui ruby_codex:
    title = "Ruby Codex"
    width = 200
    height = 140
    background = "gui/ruby_panel"
    texture_size = (200, 140)
    elements:
        image("gui/ruby_emblem", x = 10, y = 6, width = 16, height = 16)
        label("Ruby Codex", x = 32, y = 10, color = 0xFFD6E4)
        bar(x = 14, y = 48, width = 172, height = 8, fill = health_ratio, color = 0xE0115F, background = 0x26101B)
        button(id = heal_me, text = "Ruby Blessing", x = 14, y = 68, width = 172, height = 20, close = true)
    on click(heal_me, player):
        heal(player, 6.0)
        clear_effects(player)
        actionbar(player, "Ruby Blessing restored your vitality!")

overlay ruby_hud:
    anchor = top_left
    offset = (8, 8)
    condition = holding(item ruby_heart)
    elements:
        image("gui/ruby_emblem", x = 0, y = 0, width = 16, height = 16)
        label("Ruby Attuned", x = 20, y = 4, color = 0xFF8FB3)
        bar(x = 0, y = 20, width = 80, height = 5, fill = xp_ratio, color = 0xE0115F, background = 0x26101B)
```

HUD `overlay` visibility also supports `player_data_at_least(<key>, <value>)`, `in_dimension(<id>)`, `has_effect(<id>)`, or `always`, and progress bars can bind directly to `player_data(<key>)` as well as `health_ratio` / `xp_ratio`.

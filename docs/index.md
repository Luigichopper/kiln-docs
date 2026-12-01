---
layout: home

hero:
  name: Kiln
  text: Write Minecraft Mods Once.
  tagline: Clean, indentation-based .kiln declarations compiled to standalone Fabric & NeoForge projects across Minecraft 1.21.1, 1.21.3, 1.21.4, and 1.21.5 — with zero runtime library dependencies.
  image:
    src: /logo.svg
    alt: Kiln Logo
  actions:
    - theme: brand
      text: Get Started
      link: /getting-started/installation
    - theme: alt
      text: Read the Guides
      link: /guides/items-and-gear
    - theme: alt
      text: Declarations Reference
      link: /reference/declarations
    - theme: alt
      text: View on GitHub
      link: https://github.com/Luigichopper/kiln

features:
  - icon: ⚒️
    title: 8-Target Matrix Out of the Box
    details: Generates idiomatic Mojmap Java, data packs, client item definitions, equipment assets, and Gradle builds for Fabric and NeoForge across 1.21.1–1.21.5.
  - icon: 📦
    title: Zero Runtime Dependencies
    details: Outputs clean, self-contained Gradle projects. Players install your compiled JAR without needing any extra Kiln runtime or bridge library mod.
  - icon: 🎨
    title: Procedural Textures & .bbmodel Support
    details: Composite PNGs at compile time from procedural bases, vanilla/modded textures, tints, and overlays, or bring Blockbench .bbmodel rigs and animations directly.
  - icon: 🧭
    title: Full Content Coverage
    details: Items, armor, potions, machines, custom recipe_type (with auto JEI/EMI), fluids & gases, entities & trades, structures, biomes, dimensions, networking, GUIs, commands, and gamerules.
  - icon: 🧠
    title: Language Server & Formatter
    details: Ships kiln-lsp with real-time diagnostics, fuzzy typo quick-fixes, go-to-definition, workspace rename, hover docs, formatting, and a VS Code extension.
  - icon: 🧪
    title: Automated Headless In-Game Testing
    details: Run kiln test to launch real dedicated Fabric & NeoForge servers headlessly and verify items, blocks, entities, commands, gamerules, and features in-world.
---

## At a Glance

Instead of maintaining parallel Fabric/NeoForge boilerplate across four incompatible `1.21.x` Minecraft codebases, declare what your mod does once in `.kiln`:

```kiln
item ruby_sword:
    name = "Ruby Sword"
    kind = sword
    tier = ruby_tier
    attack_damage = 3.0
    attack_speed = -2.4
    tab = combat

    on hit(target, attacker):
        if chance(25%):
            ignite(target, 3 seconds)
            knockback(target, 0.6)
        add_effect(weakness, duration = 4 seconds, level = 0)
        particle(flame, count = 6)
```

Kiln lowers every declaration through target-aware feature flags — automatically emitting `SwordItem` vs `1.21.5` `Item.Properties.sword(...)` data components, `hurtEnemy(...)` `boolean` vs `void` signatures, `1.21.4+` client item JSONs, and both Fabric & NeoForge registry wiring.

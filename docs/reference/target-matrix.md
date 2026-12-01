# 8-Target Matrix

Kiln emits standalone Gradle projects using **JDK 21**, **Gradle 8.12.1**, and **Mojang Official Mappings (Mojmap)** for every combination below.

## Verified Toolchain Coordinates

| Target Slug | Minecraft | Loader / Gradle Plugin | Mod API Version |
| --- | --- | --- | --- |
| `1.21.1-fabric` | `1.21.1` | Fabric Loom `1.10.5` / Loader `0.16.14` | Fabric API `0.116.18+1.21.1` |
| `1.21.1-neoforge` | `1.21.1` | ModDevGradle `2.0.149` | NeoForge `21.1.268` |
| `1.21.3-fabric` | `1.21.3` | Fabric Loom `1.10.5` / Loader `0.16.14` | Fabric API `0.114.1+1.21.3` |
| `1.21.3-neoforge` | `1.21.3` | ModDevGradle `2.0.149` | NeoForge `21.3.100` |
| `1.21.4-fabric` | `1.21.4` | Fabric Loom `1.10.5` / Loader `0.16.14` | Fabric API `0.119.4+1.21.4` |
| `1.21.4-neoforge` | `1.21.4` | ModDevGradle `2.0.149` | NeoForge `21.4.161` |
| `1.21.5-fabric` | `1.21.5` | Fabric Loom `1.10.5` / Loader `0.16.14` | Fabric API `0.128.2+1.21.5` |
| `1.21.5-neoforge` | `1.21.5` | ModDevGradle `2.0.149` | NeoForge `21.5.97` |

## Automatic Version & Loader Adaptations

Rather than embedding runtime compatibility shims, Kiln switches codegen per target via `TargetProfile.flags` (`crates/kiln-targets`):

- **1.21.1 vs 1.21.3+:** Explicit `ResourceKey` in `Item.Properties.setId(...)` / `BlockBehaviour.Properties.setId(...)`, `FoodProperties` vs `Consumable` split, `Tier` vs `ToolMaterial`, `ArmorMaterial` holder vs record, flat recipe ingredients, `EntityRenderState`, `ServerLevel` hurt/AI/spawn/fluid signatures, `BlockEntityType` direct constructor, and `Attributes.TEMPT_RANGE`.
- **1.21.4+:** `assets/<mod_id>/items/<id>.json` client item definitions, spawn egg color tints inside item JSONs, `equipment/` armor asset root, and weighted biome music lists.
- **1.21.5+:** Data-component `Item.Properties.sword` / `.pickaxe` / `.humanoidArmor`, `appendHoverText` `TooltipDisplay` consumer, `void` `Item.hurtEnemy`, `Optional` `CompoundTag` getters (`getIntOr`, `getBooleanOr`, `getDoubleOr`), `BlockEntity.preRemoveSideEffects`, `BlockBehaviour.entityInside` 5-arg `InsideBlockEffectApplier`, `level.isBrightOutside()`, renamed `MobEffects` fields (`SPEED`, `SLOWNESS`, `STRENGTH`, etc.), dry foliage biome color, and `WanderingTraderOffersBuilder`.
- **Fabric vs NeoForge:** Direct `Registry.register` vs `DeferredRegister`, `BiomeModifications` vs `neoforge:biome_modifier` JSONs, `FabricBlockEntityTypeBuilder` vs `BlockEntityType`, `GameRuleRegistry` vs `GameRules.register`, `CommandRegistrationCallback` vs `RegisterCommandsEvent`, `SimpleFluidRenderHandler` vs `IClientFluidTypeExtensions`, `IConfigScreenFactory` vs Fabric `ModConfigScreen` (`/<mod_id>_config`), and `ResourceCondition` vs `ICondition`.

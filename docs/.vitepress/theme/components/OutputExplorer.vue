<script setup lang="ts">
import { computed, ref } from 'vue';

interface TargetOutput {
  id: string;
  label: string;
  file: string;
  code: string;
}

interface ExampleCase {
  id: string;
  title: string;
  summary: string;
  kiln: string;
  outputs: TargetOutput[];
}

const examples: ExampleCase[] = [
  {
    id: 'sword',
    title: 'Ruby Sword (Tool Tier + Hit Hook)',
    summary:
      'Compares 1.21.1/1.21.4 SwordItem subclasses against 1.21.5 data-component Item.Properties.sword(...) and void hurtEnemy.',
    kiln: `item ruby_sword:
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
        particle(flame, count = 6)`,
    outputs: [
      {
        id: '1.21.1-fabric',
        label: '1.21.1 Fabric',
        file: 'ModItems.java',
        code: `public static final Item RUBY_SWORD = new SwordItem(
    ModToolTiers.RUBY_TIER,
    new Item.Properties().attributes(SwordItem.createAttributes(ModToolTiers.RUBY_TIER, 3, -2.4f))
) {
    @Override
    public boolean hurtEnemy(ItemStack stack, LivingEntity target, LivingEntity attacker) {
        if (!target.level().isClientSide) {
            if ((target.level().getRandom().nextDouble() < (0.25))) {
                target.igniteForSeconds((float) (3.0));
                double kilnDx = attacker.getX() - target.getX();
                double kilnDz = attacker.getZ() - target.getZ();
                target.knockback((double) (0.6), kilnDx, kilnDz);
            }
            target.addEffect(new MobEffectInstance(MobEffects.WEAKNESS, 80, 0));
            if (target.level() instanceof ServerLevel sl) {
                sl.sendParticles(ParticleTypes.FLAME, target.getX(), target.getY() + 1.0, target.getZ(), 6, 0.4, 0.4, 0.4, 0.1);
            }
        }
        return super.hurtEnemy(stack, target, attacker);
    }
};`,
      },
      {
        id: '1.21.4-fabric',
        label: '1.21.4 Fabric',
        file: 'ModItems.java',
        code: `public static final ResourceKey<Item> RUBY_SWORD_KEY = key("ruby_sword");

public static final Item RUBY_SWORD = new SwordItem(
    ModToolTiers.RUBY_TIER, 3.0f, -2.4f,
    new Item.Properties().setId(RUBY_SWORD_KEY)
) {
    @Override
    public boolean hurtEnemy(ItemStack stack, LivingEntity target, LivingEntity attacker) {
        if (!target.level().isClientSide) {
            if ((target.level().getRandom().nextDouble() < (0.25))) {
                target.igniteForSeconds((float) (3.0));
                double kilnDx = attacker.getX() - target.getX();
                double kilnDz = attacker.getZ() - target.getZ();
                target.knockback((double) (0.6), kilnDx, kilnDz);
            }
            target.addEffect(new MobEffectInstance(MobEffects.WEAKNESS, 80, 0));
            if (target.level() instanceof ServerLevel sl) {
                sl.sendParticles(ParticleTypes.FLAME, target.getX(), target.getY() + 1.0, target.getZ(), 6, 0.4, 0.4, 0.4, 0.1);
            }
        }
        return super.hurtEnemy(stack, target, attacker);
    }
};`,
      },
      {
        id: '1.21.5-neoforge',
        label: '1.21.5 NeoForge',
        file: 'ModItems.java',
        code: `public static final DeferredItem<Item> RUBY_SWORD = ITEMS.registerItem(
    "ruby_sword",
    props -> new Item(props
        .sword(ModToolTiers.RUBY_TIER, 3.0f, -2.4f)
    ) {
        @Override
        public void hurtEnemy(ItemStack stack, LivingEntity target, LivingEntity attacker) {
            if (!target.level().isClientSide) {
                if ((target.level().getRandom().nextDouble() < (0.25))) {
                    target.igniteForSeconds((float) (3.0));
                    double kilnDx = attacker.getX() - target.getX();
                    double kilnDz = attacker.getZ() - target.getZ();
                    target.knockback((double) (0.6), kilnDx, kilnDz);
                }
                target.addEffect(new MobEffectInstance(MobEffects.WEAKNESS, 80, 0));
                if (target.level() instanceof ServerLevel sl) {
                    sl.sendParticles(ParticleTypes.FLAME, target.getX(), target.getY() + 1.0, target.getZ(), 6, 0.4, 0.4, 0.4, 0.1);
                }
            }
            super.hurtEnemy(stack, target, attacker);
        }
    }
);`,
      },
    ],
  },
  {
    id: 'nectar',
    title: 'Ruby Nectar (Drink + Bottle Return)',
    summary:
      'Compares 1.21.1 FoodProperties + UseAnim.DRINK against 1.21.3+ Consumables.defaultDrink() and DeferredItem.',
    kiln: `item ruby_nectar:
    name = "Ruby Nectar"
    max_stack_size = 16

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
        heal(entity, 4)`,
    outputs: [
      {
        id: '1.21.1-fabric',
        label: '1.21.1 Fabric',
        file: 'ModItems.java',
        code: `public static final Item RUBY_NECTAR = new Item(new Item.Properties()
    .stacksTo(16)
    .food(
        withEatSeconds(
            new FoodProperties.Builder()
                .nutrition(4)
                .saturationModifier(0.8f)
                .alwaysEdible()
                .usingConvertsTo(BuiltInRegistries.ITEM.get(ResourceLocation.fromNamespaceAndPath("minecraft", "glass_bottle")))
                .effect(new MobEffectInstance(MobEffects.REGENERATION, 120, 1), 1.0f)
                .build(),
            1.6f
        )
    )
) {
    @Override
    public UseAnim getUseAnimation(ItemStack stack) {
        return UseAnim.DRINK;
    }
    @Override
    public ItemStack finishUsingItem(ItemStack stack, Level level, LivingEntity entity) {
        ItemStack kilnRes = super.finishUsingItem(stack, level, entity);
        if (!level.isClientSide) {
            entity.heal(4.0f);
        }
        return kilnRes;
    }
};`,
      },
      {
        id: '1.21.5-neoforge',
        label: '1.21.5 NeoForge',
        file: 'ModItems.java',
        code: `private static final Consumable RUBY_NECTAR_CONSUMABLE = Consumables.defaultDrink()
    .consumeSeconds(1.6f)
    .onConsume(new ApplyStatusEffectsConsumeEffect(new MobEffectInstance(MobEffects.REGENERATION, 120, 1), 1.0f))
    .build();

public static final DeferredItem<Item> RUBY_NECTAR = ITEMS.registerItem(
    "ruby_nectar",
    props -> new Item(props
        .stacksTo(16)
        .food(
            new FoodProperties.Builder()
                .nutrition(4)
                .saturationModifier(0.8f)
                .alwaysEdible()
                .build(),
            RUBY_NECTAR_CONSUMABLE
        )
        .usingConvertsTo(BuiltInRegistries.ITEM.getValue(ResourceLocation.fromNamespaceAndPath("minecraft", "glass_bottle")))
    ) {
        @Override
        public ItemStack finishUsingItem(ItemStack stack, Level level, LivingEntity entity) {
            ItemStack kilnRes = super.finishUsingItem(stack, level, entity);
            if (!level.isClientSide) {
                entity.heal(4.0f);
            }
            return kilnRes;
        }
    }
);`,
      },
    ],
  },
  {
    id: 'gamerules',
    title: 'GameRules & Brigadier Commands',
    summary:
      'Compares Fabric GameRuleRegistry + CommandRegistrationCallback against NeoForge GameRules.register + Mth.clamp.',
    kiln: `gamerule ruby_bonus_xp:
    name = "Ruby Bonus XP"
    type = int
    default = 5
    min = 0
    max = 100
    category = player

command rubymod:
    permission = 2
    subcommand reward(target: player):
        give_xp(target, gamerule.ruby_bonus_xp)`,
    outputs: [
      {
        id: '1.21.5-fabric',
        label: '1.21.5 Fabric',
        file: 'ModGameRules.java',
        code: `public final class ModGameRules {
    public static GameRules.Key<GameRules.IntegerValue> RUBY_BONUS_XP;

    public static void register() {
        RUBY_BONUS_XP = GameRuleRegistry.register(
            "rubyBonusXp",
            GameRules.Category.PLAYER,
            GameRuleFactory.createIntRule(5, 0, 100)
        );
    }

    public static int getInt(Level level, GameRules.Key<GameRules.IntegerValue> key, int fallback, int min, int max) {
        int val = getInt(level, key, fallback);
        return Mth.clamp(val, min, max);
    }
}`,
      },
      {
        id: '1.21.5-neoforge',
        label: '1.21.5 NeoForge',
        file: 'ModGameRules.java + ModCommands.java',
        code: `// ModGameRules.java
RUBY_BONUS_XP = GameRules.register("rubyBonusXp", GameRules.Category.PLAYER, GameRules.IntegerValue.create(5));

public static int getInt(Level level, GameRules.Key<GameRules.IntegerValue> key, int fallback, int min, int max) {
    int val = getInt(level, key, fallback);
    return Mth.clamp(val, min, max);
}

// ModCommands.java
Commands.literal("rubymod")
    .requires(src -> src.hasPermission(2))
    .then(Commands.literal("reward").then(Commands.argument("target", EntityArgument.player()).executes(ctx -> {
        ServerPlayer target = EntityArgument.getPlayer(ctx, "target");
        target.giveExperiencePoints(ModGameRules.getInt(level, ModGameRules.RUBY_BONUS_XP, 5, 0, 100));
        return 1;
    })));`,
      },
    ],
  },
];

const selectedExampleId = ref(examples[0].id);
const selectedTargetIdx = ref(0);

const activeExample = computed(() => {
  return examples.find((e) => e.id === selectedExampleId.value) ?? examples[0];
});

const activeOutput = computed(() => {
  const list = activeExample.value.outputs;
  return list[selectedTargetIdx.value] ?? list[0];
});

function selectExample(id: string) {
  selectedExampleId.value = id;
  selectedTargetIdx.value = 0;
}
</script>

<template>
  <div class="kiln-explorer">
    <div class="explorer-bar">
      <div class="pill-group">
        <span class="bar-label">Example:</span>
        <button
          v-for="ex in examples"
          :key="ex.id"
          type="button"
          class="pill-btn"
          :class="{ active: ex.id === activeExample.id }"
          @click="selectExample(ex.id)"
        >
          {{ ex.title }}
        </button>
      </div>
      <div class="pill-group">
        <span class="bar-label">Target:</span>
        <button
          v-for="(out, idx) in activeExample.outputs"
          :key="out.id"
          type="button"
          class="pill-btn target"
          :class="{ active: idx === selectedTargetIdx || (selectedTargetIdx >= activeExample.outputs.length && idx === 0) }"
          @click="selectedTargetIdx = idx"
        >
          {{ out.label }}
        </button>
      </div>
    </div>

    <p class="explorer-summary">{{ activeExample.summary }}</p>

    <div class="explorer-grid">
      <div class="pane">
        <div class="pane-head">Input (.kiln)</div>
        <pre class="pane-code"><code>{{ activeExample.kiln }}</code></pre>
      </div>
      <div class="pane">
        <div class="pane-head">{{ activeOutput.label }} — {{ activeOutput.file }}</div>
        <pre class="pane-code"><code>{{ activeOutput.code }}</code></pre>
      </div>
    </div>
  </div>
</template>

<style scoped>
.kiln-explorer {
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 16px;
  background: var(--vp-c-bg-soft);
  margin: 16px 0 24px;
}

.explorer-bar {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.pill-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.bar-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  min-width: 64px;
}

.pill-btn {
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13px;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s, color 0.15s;
}

.pill-btn:hover {
  border-color: var(--vp-c-brand-1);
}

.pill-btn.active {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #ffffff;
}

.explorer-summary {
  margin: 12px 0;
  font-size: 14px;
  color: var(--vp-c-text-2);
}

.explorer-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 12px;
}

.pane {
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-code-block-bg);
  overflow: hidden;
}

.pane-head {
  padding: 8px 12px;
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-alt);
}

.pane-code {
  margin: 0;
  padding: 12px;
  font-size: 12.5px;
  line-height: 1.55;
  overflow-x: auto;
  color: var(--vp-c-text-1);
}
</style>

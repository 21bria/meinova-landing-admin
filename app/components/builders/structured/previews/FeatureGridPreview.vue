<script setup lang="ts">
const props = defineProps<{
    data: Record<string, any>
}>()

const fallbackCards = [
    {
        eyebrow: "Monitoring",
        title: "Operational Visibility",
        description:
            "Improve visibility across activities, performance, and key business processes.",
    },
    {
        eyebrow: "Planning",
        title: "Structured Execution",
        description:
            "Support better coordination, planning, and measurable execution across teams.",
    },
    {
        eyebrow: "Operations",
        title: "Reliable Performance",
        description:
            "Deliver consistent results through discipline, quality, and continuous improvement.",
    },
    {
        eyebrow: "Growth",
        title: "Long-Term Improvement",
        description:
            "Build sustainable growth through innovation, collaboration, and accountability.",
    },
]

const cards = computed(() => {
    if (Array.isArray(props.data.cards) && props.data.cards.length) {
        return props.data.cards
    }

    if (Array.isArray(props.data.items) && props.data.items.length) {
        return props.data.items
    }

    if (Array.isArray(props.data.blocks) && props.data.blocks.length) {
        return props.data.blocks
    }

    return fallbackCards
})
</script>
<template>
  <div class="relative overflow-hidden rounded-xl bg-background p-8 text-foreground">
    <div
      class="absolute inset-0 opacity-[0.25]
      bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),
      linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)]
      bg-[size:72px_72px]"
    />

    <div
      class="absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(16,185,129,0.10),transparent_30%)]"
    />

    <div class="relative z-10 grid gap-8">
      <div
        v-if="data.eyebrow || data.title || data.subtitle"
        class="max-w-3xl"
      >
        <p
          v-if="data.eyebrow"
          class="text-[10px] font-black uppercase tracking-[0.35em] text-emerald-500"
        >
          {{ data.eyebrow }}
        </p>

        <h3
          v-if="data.title"
          class="mt-3 text-4xl font-black tracking-[-0.04em] text-foreground"
        >
          {{ data.title }}
        </h3>

        <p
          v-if="data.subtitle"
          class="mt-3 text-sm leading-7 text-muted-foreground"
        >
          {{ data.subtitle }}
        </p>
      </div>

      <div class="grid gap-6 md:grid-cols-2">
        <div
          v-for="(card, index) in cards"
          :key="index"
          class="
            rounded-[1.6rem]
            border
            bg-card
            p-8
            text-card-foreground
            shadow-sm
            transition
            hover:border-emerald-400/40
          "
        >
          <p
            class="text-[10px] font-black uppercase tracking-[0.38em] text-emerald-500"
          >
            {{
              card.eyebrow ||
              card.label ||
              card.metric ||
              `Feature ${Number(index) + 1}`
            }}
          </p>

          <h4
            class="mt-5 text-2xl font-black leading-tight tracking-[-0.03em]"
          >
            {{ card.title || "Feature Title" }}
          </h4>

          <p
            class="mt-5 text-base leading-8 text-muted-foreground"
          >
            {{
              card.description ||
              card.content ||
              "Use this card to describe a key capability, service, value, or business strength."
            }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
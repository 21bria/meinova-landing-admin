<script setup lang="ts">
const props = defineProps<{ data: Record<string, any> }>()

const fallbackCards = [
  {
    label: "Feature One",
    title: "Highlight Your Strength",
    description:
      "Describe a key capability, service, or value proposition here.",
  },
  {
    label: "Feature Two",
    title: "Showcase Your Expertise",
    description:
      "Explain how your organization delivers value and results.",
  },
  {
    label: "Feature Three",
    title: "Support Business Growth",
    description:
      "Present opportunities, achievements, or strategic initiatives.",
  },
  {
    label: "Feature Four",
    title: "Drive Continuous Improvement",
    description:
      "Highlight innovation, collaboration, and future development.",
  },
]

const cards = computed(() =>
  Array.isArray(props.data.cards) && props.data.cards.length
    ? props.data.cards
    : fallbackCards
)
</script>
<template>
  <div
    class="relative overflow-hidden rounded-xl border bg-background p-10 text-foreground"
  >
    <div
      class="absolute inset-0 bg-[radial-gradient(circle_at_95%_10%,rgba(16,185,129,0.10),transparent_30%)]"
    />

    <div class="relative z-10 grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
      <div class="flex flex-col justify-start gap-5">
        <p
          class="text-[10px] font-black uppercase tracking-[0.35em] text-emerald-500"
        >
          {{ data.eyebrow || "Career" }}
        </p>

        <h3
          class="max-w-xl text-4xl font-black leading-tight tracking-[-0.04em] text-foreground md:text-5xl"
        >
          {{
            data.title ||
            "Build your future with a team that values growth and collaboration."
          }}
        </h3>

        <p
          class="max-w-xl text-lg leading-8 text-muted-foreground"
        >
          {{
            data.subtitle ||
            "Create meaningful impact through innovation, teamwork, continuous learning, and a commitment to excellence."
          }}
        </p>

        <div class="flex flex-wrap gap-3">
          <div
            v-if="data.primary_button_text"
            class="rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground"
          >
            {{ data.primary_button_text }}
          </div>

          <div
            v-if="data.secondary_button_text"
            class="rounded-full border bg-background px-5 py-2.5 text-xs font-bold text-foreground"
          >
            {{ data.secondary_button_text }}
          </div>
        </div>
      </div>

      <div class="grid gap-4 md:grid-cols-2">
        <div
          v-for="(card, index) in cards"
          :key="index"
          class="rounded-[1.5rem] border bg-card p-6 text-card-foreground shadow-sm"
        >
          <p
            class="text-[10px] font-black uppercase tracking-[0.35em] text-emerald-500"
          >
            {{ card.label || card.eyebrow || "Value" }}
          </p>

          <h4
            class="mt-4 text-xl font-black leading-tight"
          >
            {{ card.title || "Card Title" }}
          </h4>

          <p
            class="mt-4 text-sm leading-7 text-muted-foreground"
          >
            {{ card.description || "Card description goes here." }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
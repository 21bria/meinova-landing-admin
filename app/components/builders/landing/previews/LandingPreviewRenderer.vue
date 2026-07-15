<script setup lang="ts">
import HeroStatsCardsPreview from "./HeroStatsCardsPreview.vue"
import StatsOnlyPreview from "./StatsOnlyPreview.vue"
import FeatureCardsPreview from "./FeatureCardsPreview.vue"
import HeroCardsPreview from "./HeroCardsPreview.vue"

const props = defineProps<{
  data: Record<string, any>
}>()

const layout = computed(() => props.data?.layout ?? "hero_stats_cards")

const component = computed(() => {
  switch (layout.value) {
    case "stats_only":
      return StatsOnlyPreview
    case "feature_cards":
      return FeatureCardsPreview
    case "hero_cards":
      return HeroCardsPreview
    default:
      return HeroStatsCardsPreview
  }
})

type Usage = {
  description: string
  tags: string[]
}

const defaultUsage: Usage = {
  description:
    "Best for landing page feature sections, ESG highlights, operational summaries, and company capability introductions.",
  tags: ["Landing", "ESG", "Company", "Operations", "Highlights"],
}

const usageMap: Record<string, Usage> = {
  hero_stats_cards: defaultUsage,
  stats_only: {
    description:
      "Best for KPI summaries, company facts, operational metrics, ESG numbers, and quick business highlights.",
    tags: ["Stats", "KPI", "Metrics", "Facts"],
  },
  feature_cards: {
    description:
      "Best for feature highlights, service benefits, ESG programs, values, and company capability cards.",
    tags: ["Features", "Services", "Programs", "Values"],
  },
  hero_cards: {
  description:
    "Best for career pages, company culture, service highlights, and value-focused landing sections.",
  tags: ["Career", "Culture", "Values", "Services"],
},
}

const usage = computed<Usage>(() => usageMap[layout.value] ?? defaultUsage)
</script>

<template>
  <div class="grid gap-3">
    <div class="rounded-2xl border bg-muted/30 p-4">
      <div class="mb-3 flex items-center justify-between">
        <p class="text-sm font-semibold">Live Preview</p>

        <span class="rounded-full bg-background px-3 py-1 text-[11px] text-muted-foreground">
          {{ layout }}
        </span>
      </div>

      <component :is="component" :data="data" />
    </div>

    <div class="rounded-xl border bg-background p-4">
      <p class="text-sm font-semibold">Recommended Usage</p>

      <p class="mt-1 text-xs leading-5 text-muted-foreground">
        {{ usage.description }}
      </p>

      <div class="mt-3 flex flex-wrap gap-2">
        <span
          v-for="tag in usage.tags"
          :key="tag"
          class="rounded-full border bg-muted px-3 py-1 text-[11px] font-medium text-muted-foreground"
        >
          {{ tag }}
        </span>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import ESGPreview from "./ESGPreview.vue"
import CardsBlocksPreview from "./CardsBlocksPreview.vue"
import FeatureGridPreview from "./FeatureGridPreview.vue"
import TimelinePreview from "./TimelinePreview.vue"
import QuotePreview from "./QuotePreview.vue"
import BulletPreview from "./BulletPreview.vue"
import CheckPreview from "./CheckPreview.vue"
import NumberPreview from "./NumberPreview.vue"
import IconPreview from "./IconPreview.vue"

const props = defineProps<{
  data: Record<string, any>
}>()

const layout = computed(() => props.data?.layout ?? "esg")

const component = computed(() => {
  switch (layout.value) {
    case "cards_blocks":
      return CardsBlocksPreview
    case "feature_grid":
      return FeatureGridPreview
    case "timeline":
      return TimelinePreview
    case "bullet":
      return BulletPreview
    case "check":
      return CheckPreview
    case "number":
      return NumberPreview
    case "icon":
      return IconPreview
    case "quote":
      return QuotePreview
    default:
      return ESGPreview
  }
})

type Usage = {
  description: string
  tags: string[]
}

const defaultUsage: Usage = {
  description:
    "Best for ESG, sustainability, governance, environment, community, operations, and company overview sections.",
  tags: ["ESG", "Sustainability", "Governance", "Community", "Operations"],
}

const usageMap: Record<string, Usage> = {
  esg: defaultUsage,
  cards_blocks: {
    description:
      "Best for company values, service categories, operational focus areas, and structured landing page content.",
    tags: ["Values", "Services", "Focus Areas", "Company"],
  },
  timeline: {
    description:
      "Best for history, milestones, project stages, roadmap, implementation steps, and long-term programs.",
    tags: ["Timeline", "Milestone", "Roadmap", "History"],
  },
  quote: {
    description:
      "Best for leadership messages, ESG statements, commitments, vision statements, and brand messaging.",
    tags: ["Quote", "Leadership", "Vision", "Statement"],
  },
}

const usage = computed<Usage>(() => usageMap[layout.value] ?? defaultUsage)
</script>

<template>
  <div class="grid gap-3">
    <div class="rounded-2xl border bg-muted/30 p-4">
      <div class="mb-3 flex items-center justify-between">
        <p class="text-sm font-semibold">
          Live Preview
        </p>

        <span class="rounded-full bg-background px-3 py-1 text-[11px] text-muted-foreground">
          {{ layout }}
        </span>
      </div>

      <component :is="component" :data="data" />
    </div>

    <div class="rounded-xl border bg-background p-4">
      <p class="text-sm font-semibold">
        Recommended Usage
      </p>

      <p class="mt-1 text-xs leading-5 text-muted-foreground">
        {{ usage.description }}
      </p>

      <div class="mt-3 flex flex-wrap gap-2">
        <span v-for="tag in usage.tags" :key="tag"
          class="rounded-full border bg-muted px-3 py-1 text-[11px] font-medium text-muted-foreground">
          {{ tag }}
        </span>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import SplitRightPreview from "./SplitRightPreview.vue"
import SplitLeftPreview from "./SplitLeftPreview.vue"
import ImageCollagePreview from "./ImageCollagePreview.vue"
import CenteredPreview from "./CenteredPreview.vue"
import FullWidthPreview from "./FullWidthPreview.vue"
import EditorialTextPreview from "./EditorialTextPreview.vue"
import TwoColumnPreview from "./TwoColumnPreview.vue"

const props = defineProps<{
  data: Record<string, any>
}>()

const layout = computed(() => props.data?.data?.layout ?? "split-right")

const component = computed(() => {
  switch (layout.value) {
    case "split-left":
      return SplitLeftPreview

    case "centered":
      return CenteredPreview

    case "full-width":
      return FullWidthPreview

    case "editorial-text":
      return EditorialTextPreview

    case "two-column":
      return TwoColumnPreview 

    case "image-collage":
      return ImageCollagePreview

    default:
      return SplitRightPreview
  }
})
type Usage = {
  description: string
  tags: string[]
}

const usageMap: Record<string, Usage> = {
  "split-right": {
    description:
      "Best for about sections, company overview, ESG introduction, and service highlights with visual support.",
    tags: ["About", "Company", "ESG", "Services"],
  },
  "split-left": {
    description:
      "Best for visual-first storytelling, culture sections, sustainability, and community program introductions.",
    tags: ["Visual Story", "Culture", "Community", "Sustainability"],
  },
  centered: {
    description:
      "Best for short introductions, mission statements, page summaries, and clean message-focused sections.",
    tags: ["Intro", "Mission", "Summary", "Statement"],
  },
  "full-width": {
    description:
      "Best for long-form content, company descriptions, policy text, and editorial-style page sections.",
    tags: ["Long Form", "Editorial", "Policy", "Description"],
  },
}

// const defaultUsage: Usage = {
//   description:
//     "Best for about sections, company overview, ESG introduction, and service highlights with visual support.",
//   tags: ["About", "Company", "ESG", "Services"],
// }

// const usage = computed<Usage>(() => {
//   return usageMap[layout.value] ?? defaultUsage
// })
const defaultUsage = usageMap["split-right"]!

const usage = computed(() => {
  return usageMap[layout.value] ?? defaultUsage
})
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
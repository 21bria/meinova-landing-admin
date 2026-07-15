<script setup lang="ts">
import CenteredCtaPreview from "./CenteredCtaPreview.vue"
import SplitCtaPreview from "./SplitCtaPreview.vue"
import ImageCtaPreview from "./ImageCtaPreview.vue"
import DarkCtaPreview from "./DarkCtaPreview.vue"

const props = defineProps<{
  data: Record<string, any>
}>()

const layout = computed(() => props.data?.layout ?? "centered_cta")

const component = computed(() => {
  switch (layout.value) {
    case "split_cta":
      return SplitCtaPreview
    case "image_cta":
      return ImageCtaPreview
    case "dark_cta":
      return DarkCtaPreview
    default:
      return CenteredCtaPreview
  }
})

type Usage = {
  description: string
  tags: string[]
}

const defaultUsage: Usage = {
  description:
    "Best for general contact sections, conversion blocks, partnership prompts, and page closing sections.",
  tags: ["Contact", "Conversion", "Partnership", "General"],
}

const usageMap: Record<string, Usage> = {
  centered_cta: defaultUsage,
  split_cta: {
    description:
      "Best for service pages, project pages, and sections that need a strong message with supporting stats.",
    tags: ["Services", "Projects", "Stats", "Company"],
  },
  image_cta: {
    description:
      "Best for career pages, project showcases, community pages, and image-supported conversion sections.",
    tags: ["Career", "Projects", "Image", "Community"],
  },
  dark_cta: {
    description:
      "Best for premium landing pages, ESG commitments, investor prompts, and high-impact page endings.",
    tags: ["Premium", "ESG", "Investor", "Impact"],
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
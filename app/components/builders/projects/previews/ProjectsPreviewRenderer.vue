<script setup lang="ts">
import MapShowcasePreview from "./MapShowcasePreview.vue"
import ProjectsGridPreview from "./ProjectsGridPreview.vue"
import ProjectCardsPreview from "./ProjectCardsPreview.vue"
import InteractiveMapPreview from "./InteractiveMapPreview.vue"

const props = defineProps<{
  data: Record<string, any>
}>()

const layout = computed(() => props.data?.layout ?? "map_showcase")

const component = computed(() => {
  switch (layout.value) {
    case "projects_grid":
      return ProjectsGridPreview
    case "project_cards":
      return ProjectCardsPreview
    case "interactive_map":
      return InteractiveMapPreview
    default:
      return MapShowcasePreview
  }
})

type Usage = {
  description: string
  tags: string[]
}

const defaultUsage: Usage = {
  description:
    "Best for mining sites, project locations, regional operations, branch presence, and strategic location showcase.",
  tags: ["Mining", "Projects", "Map", "Locations"],
}

const usageMap: Record<string, Usage> = {
  map_showcase: defaultUsage,
  projects_grid: {
    description:
      "Best for project portfolio, business units, construction projects, property projects, and corporate project listings.",
    tags: ["Portfolio", "Projects", "Grid", "Business"],
  },
  project_cards: {
    description:
      "Best for image-supported project showcases, active operations, services, and regional project summaries.",
    tags: ["Cards", "Image", "Operations", "Showcase"],
  },
  interactive_map: {
    description:
      "Best for operational maps, IUP/site locations, national/regional presence, and map-based project discovery.",
    tags: ["Interactive", "Map", "Sites", "Regional"],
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
<script setup lang="ts">
import CompanyHistoryPreview from "./CompanyHistoryPreview.vue"
import ModernJourneyPreview from "./ModernJourneyPreview.vue"
import TimelineRoadmapPreview from "./TimelineRoadmapPreview.vue"
import ImageTimelinePreview from "./ImageTimelinePreview.vue"

const props = withDefaults(
  defineProps<{
    data: Record<string, any>
    showChrome?: boolean
  }>(),
  {
    showChrome: true,
  }
)

const previewData = computed(() => props.data ?? {})

const layout = computed(() => {
  return previewData.value.layout || "company_history"
})

const component = computed(() => {
  switch (layout.value) {
    case "modern_journey":
      return ModernJourneyPreview

    case "roadmap":
      return TimelineRoadmapPreview

    case "image_timeline":
      return ImageTimelinePreview

    case "company_history":
    default:
      return CompanyHistoryPreview
  }
})
</script>

<template>
  <component
    v-if="!showChrome"
    :is="component"
    :data="previewData"
  />

  <div v-else class="grid gap-3">
    <div class="rounded-2xl border bg-muted/30 p-4">
      <div class="mb-3 flex items-center justify-between">
        <p class="text-sm font-semibold">
          Live Preview
        </p>

        <span class="rounded-full bg-background px-3 py-1 text-[11px] text-muted-foreground">
          {{ layout }}
        </span>
      </div>

      <component :is="component" :data="previewData" />
    </div>
  </div>
</template>
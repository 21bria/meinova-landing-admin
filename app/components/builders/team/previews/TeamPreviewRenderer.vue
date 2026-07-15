<script setup lang="ts">
import LeadershipGridPreview from "./LeadershipGridPreview.vue"
import ExecutiveCardsPreview from "./ExecutiveCardsPreview.vue"
import FeaturedLeaderPreview from "./FeaturedLeaderPreview.vue"
import OrgStructurePreview from "./OrgStructurePreview.vue"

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
  return previewData.value.layout || "leadership_grid"
})

const component = computed(() => {
  switch (layout.value) {
    case "executive_cards":
      return ExecutiveCardsPreview

    case "featured_leader":
      return FeaturedLeaderPreview

    case "org_structure":
      return OrgStructurePreview

    case "leadership_grid":
    default:
      return LeadershipGridPreview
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
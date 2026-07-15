<script setup lang="ts">
import CoreValuesPreview from "./CoreValuesPreview.vue"
import IconValuesPreview from "./IconValuesPreview.vue"
import TimelineValuesPreview from "./TimelineValuesPreview.vue"
import CultureValuesPreview from "./CultureValuesPreview.vue"

const props = withDefaults(
  defineProps<{
    data: Record<string, any>
    showChrome?: boolean
  }>(),
  {
    showChrome: true,
  }
)

const previewData = computed(() => unref(props.data) ?? {})

const layout = computed(() => {
  return previewData.value.layout || "core_values"
})

const component = computed(() => {
  switch (layout.value) {
    case "icon_values":
      return IconValuesPreview

    case "timeline_values":
      return TimelineValuesPreview

    case "culture_values":
      return CultureValuesPreview

    case "core_values":
    default:
      return CoreValuesPreview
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

      <component
        :is="component"
        :data="previewData"
      />
    </div>
  </div>
</template>
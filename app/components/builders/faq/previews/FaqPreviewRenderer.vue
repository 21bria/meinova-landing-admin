<script setup lang="ts">
import FaqFullPreview from "./FaqFullPreview.vue"
import FaqSplitPreview from "./FaqSplitPreview.vue"
import FaqGridPreview from "./FaqGridPreview.vue"

const props = withDefaults(
  defineProps<{
    data: Record<string, any>
    showChrome?: boolean
  }>(),
  {
    showChrome: true,
  }
)

const layout = computed(() => props.data?.layout ?? "faq_full")

const component = computed(() => {
  switch (layout.value) {
    case "faq_left":
    case "faq_right":
      return FaqSplitPreview
    case "faq_grid":
      return FaqGridPreview
    default:
      return FaqFullPreview
  }
})
</script>

<template>
  <component
    v-if="!showChrome"
    :is="component"
    :data="data"
  />

  <div v-else class="grid gap-3">
    <div class="rounded-2xl border bg-muted/30 p-4">
      <div class="mb-3 flex items-center justify-between">
        <p class="text-sm font-semibold">Live Preview</p>

        <span class="rounded-full bg-background px-3 py-1 text-[11px] text-muted-foreground">
          {{ layout }}
        </span>
      </div>

      <component :is="component" :data="data" />
    </div>
  </div>
</template>
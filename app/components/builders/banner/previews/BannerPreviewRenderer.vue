<script setup lang="ts">
import StaticBannerPreview from "./StaticBannerPreview.vue"
import VerticalBannerPreview from "./VerticalBannerPreview.vue"
import PromoBannerPreview from "./PromoBannerPreview.vue"
import FloatingBannerPreview from "./FloatingBannerPreview.vue"

const props = withDefaults(
  defineProps<{
    data: Record<string, any>
    showChrome?: boolean
  }>(),
  {
    showChrome: true,
  }
)

const layout = computed(() => props.data?.layout ?? "static_banner")

const component = computed(() => {
  switch (layout.value) {
    case "vertical_banner":
      return VerticalBannerPreview
    case "promo_banner":
      return PromoBannerPreview
    case "floating_banner":
      return FloatingBannerPreview
    default:
      return StaticBannerPreview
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
        <p class="text-sm font-semibold">
          Live Preview
        </p>

        <span class="rounded-full bg-background px-3 py-1 text-[11px] text-muted-foreground">
          {{ layout }}
        </span>
      </div>

      <component :is="component" :data="data" />
    </div>
  </div>
</template>
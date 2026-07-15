<script setup lang="ts">
import FooterCorporate from "./FooterCorporate.vue"
import FooterColumns from "./FooterColumns.vue"
import FooterSimple from "./FooterSimple.vue"
import FooterEnterpriseDark from "./FooterEnterpriseDark.vue"
const props = defineProps<{
  data: Record<string, any>
}>()

const currentComponent = computed(() => {
  switch (props.data?.layout) {
    case "footer_simple":
      return FooterSimple
    case "footer_columns":
      return FooterColumns
    case "footer_enterprise_dark":
      return FooterEnterpriseDark
    default:
      return FooterCorporate
  }
})
</script>

<template>
  <div class="rounded-2xl border bg-muted/30 p-4">
    <div class="mb-3">
      <h4 class="text-sm font-semibold">Live Preview</h4>
      <p class="text-xs text-muted-foreground">
        Footer section preview.
      </p>
    </div>

    <component
      :is="currentComponent"
      :data="data"
    />
  </div>
</template>
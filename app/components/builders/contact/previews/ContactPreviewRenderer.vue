<script setup lang="ts">
import ContactSplit from "../variants/ContactSplit.vue"
import ContactCards from "../variants/ContactCards.vue"
import ContactMap from "../variants/ContactMap.vue"
import ContactSimple from "../variants/ContactSimple.vue"

const props = defineProps<{
  data: Record<string, any>
}>()

const currentComponent = computed(() => {
  switch (props.data?.layout) {
    case "contact_cards":
      return ContactCards
    case "contact_map":
      return ContactMap
    case "contact_simple":
      return ContactSimple
    case "contact_split":
    default:
      return ContactSplit
  }
})
</script>

<template>
  <div class="rounded-2xl border bg-muted/30 p-4">
    <div class="mb-3">
      <h4 class="text-sm font-semibold">Live Preview</h4>
      <p class="text-xs text-muted-foreground">
        Contact section preview.
      </p>
    </div>

    <component
      :is="currentComponent"
      :data="data"
    />
  </div>
</template>
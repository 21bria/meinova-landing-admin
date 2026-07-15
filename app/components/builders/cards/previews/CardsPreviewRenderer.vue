<script setup lang="ts">
import DarkOperationalCardsPreview from "./DarkOperationalCardsPreview.vue"
import LightCardsPreview from "./LightCardsPreview.vue"
import MinimalCardsPreview from "./MinimalCardsPreview.vue"

const props = withDefaults(
  defineProps<{
    data: Record<string, any>
    showChrome?: boolean
  }>(),
  {
    showChrome: true,
  }
)

const layout = computed(() => props.data?.layout ?? "dark_operational")

const component = computed(() => {
  switch (layout.value) {
    case "light_cards":
      return LightCardsPreview

    case "minimal_cards":
      return MinimalCardsPreview

    default:
      return DarkOperationalCardsPreview
  }
})

type Usage = {
  description: string
  tags: string[]
}

const defaultUsage: Usage = {
  description:
    "Best for operational blocks, mining modules, services, business capabilities, and feature highlights.",
  tags: ["Operations", "Services", "Features", "Modules", "Process"],
}

const usageMap: Record<string, Usage> = {
  dark_operational: defaultUsage,

  light_cards: {
    description:
      "Best for company pages, service highlights, management focus areas, ESG pillars, and readable business content.",
    tags: ["Company", "Services", "Management", "ESG"],
  },

  minimal_cards: {
    description:
      "Best for clean landing pages, simple feature lists, values, principles, and lightweight content cards.",
    tags: ["Minimal", "Values", "Principles", "Features"],
  },
}

const usage = computed<Usage>(() => {
  return usageMap[layout.value] ?? defaultUsage
})
</script>

<template>
  <!-- Page Builder Preview -->
  <component
    v-if="!showChrome"
    :is="component"
    :data="data"
  />

  <!-- Builder Editor -->
  <div v-else class="grid gap-3">
    <div class="rounded-2xl border bg-muted/30 p-4">
      <div class="mb-3 flex items-center justify-between">
        <p class="text-sm font-semibold">
          Live Preview
        </p>

        <span
          class="rounded-full bg-background px-3 py-1 text-[11px] text-muted-foreground"
        >
          {{ layout }}
        </span>
      </div>

      <component
        :is="component"
        :data="data"
      />
    </div>

    <div class="rounded-xl border bg-background p-4">
      <p class="text-sm font-semibold">
        Recommended Usage
      </p>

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
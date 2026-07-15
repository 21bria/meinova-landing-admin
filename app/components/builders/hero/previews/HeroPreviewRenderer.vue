<script setup lang="ts">
import HeroDefaultPreview from "./HeroDefaultPreview.vue"
import HeroSplitPreview from "./HeroSplitPreview.vue"
import HeroCenterPreview from "./HeroCenterPreview.vue"
import HeroFullImagePreview from "./HeroFullImagePreview.vue"
import HeroVideoPreview from "./HeroVideoPreview.vue"
import HeroMiningOrbitPreview from "./HeroMiningOrbitPreview.vue"
import HeroCareerPreview from "./HeroCareerPreview.vue"
import HeroCreativeSplitPreview from "./HeroCreativeSplitPreview.vue"
import HeroTacticalPreview from "./HeroTacticalPreview.vue"

const props = defineProps<{
  variant?: string
  data: Record<string, any>
}>()

const component = computed(() => {
  switch (props.variant) {
    case "hero_split":
      return HeroSplitPreview
    case "hero_center":
      return HeroCenterPreview
    case "hero_full_image":
      return HeroFullImagePreview
    case "hero_video":
      return HeroVideoPreview
    case "hero_mining_orbit":
      return HeroMiningOrbitPreview
    case "hero_creative_split":
      return HeroCreativeSplitPreview
    case "hero_tactical":
      return HeroTacticalPreview
    case "hero_career":
      return HeroCareerPreview
    default:
      return HeroDefaultPreview
  }
})

type HeroUsage = {
  description: string
  tags: string[]
}

const defaultUsage: HeroUsage = {
  description:
    "Best for corporate websites, SaaS products, consulting firms, technology companies, and company profile pages.",
  tags: ["Corporate", "SaaS", "Consulting", "Technology", "Company Profile"],
}

const usageMap: Record<string, HeroUsage> = {
  hero_default: defaultUsage,

  hero_split: {
    description:
      "Best for about pages, services, sustainability, management profile, and company introduction sections.",
    tags: ["About Us", "Services", "Sustainability", "Management"],
  },

  hero_full_image: {
    description:
      "Best for mining sites, construction projects, factories, industrial operations, and project showcase pages.",
    tags: ["Mining Site", "Construction", "Factory", "Project"],
  },

  hero_mining_orbit: {
    description:
      "Best for mining, nickel industry, digital mining platforms, AI analytics, and technology-driven operations.",
    tags: ["Mining", "Nickel", "AI", "Analytics", "Technology"],
  },

  hero_tactical: {
    description:
      "Best for security services, mining contractors, heavy equipment, logistics, and industrial companies.",
    tags: ["Security", "Contractor", "Heavy Equipment", "Logistics"],
  },

  hero_creative_split: {
    description:
      "Best for creative agencies, portfolios, design studios, marketing companies, and modern brand websites.",
    tags: ["Agency", "Portfolio", "Creative", "Design Studio"],
  },

  hero_career: {
    description:
      "Best for recruitment pages, career landing pages, company culture, and open position promotions.",
    tags: ["Career", "Hiring", "Team", "Culture"],
  },
}

const usage = computed<HeroUsage>(() => {
  const key = props.variant ?? "hero_default"
  return usageMap[key] ?? defaultUsage
})

</script>

<template>
  <div class="rounded-2xl border bg-muted/30 p-4">
    <div class="mb-3 flex items-center justify-between">
      <p class="text-sm font-semibold">Live Preview</p>
      <span class="rounded-full bg-background px-3 py-1 text-[11px] text-muted-foreground">
        {{ variant || "hero_default" }}
      </span>
    </div>
    <component :is="component" :data="data" />
  </div>

  <div class="mt-2 rounded-xl border bg-background p-4">
    <p class="text-sm font-semibold">
      Recommended Usage
    </p>

    <p class="mt-1 text-xs leading-5 text-muted-foreground">
      {{ usage?.description }}
    </p>

    <div class="mt-3 flex flex-wrap gap-2">
      <span v-for="tag in usage?.tags ?? []" :key="tag"
        class="rounded-full border bg-muted px-3 py-1 text-[11px] font-medium text-muted-foreground">
        {{ tag }}
      </span>
    </div>
  </div>
</template>
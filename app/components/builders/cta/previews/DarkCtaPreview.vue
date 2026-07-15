<script setup lang="ts">
const props = defineProps<{ data: Record<string, any> }>()

const fallbackStats = [
  { value: "24/7", label: "Digital Access", description: "Always available content management." },
  { value: "100%", label: "CMS Driven", description: "Manage pages without hardcoding." },
]

const stats = computed(() =>
  Array.isArray(props.data.stats) && props.data.stats.length
    ? props.data.stats
    : fallbackStats
)
</script>

<template>
  <div class="relative overflow-hidden rounded-xl bg-black p-10 text-white">
    <img
      v-if="data.background_image"
      :src="data.background_image"
      class="absolute inset-0 h-full w-full object-cover opacity-25"
    />

    <div class="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(234,179,8,0.20),transparent_34%)]"></div>
    <div class="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:72px_72px]"></div>

    <div class="relative z-10 mx-auto grid max-w-5xl gap-8 text-center">
      <p class="text-[10px] font-black uppercase tracking-[0.35em] text-amber-400">
        {{ data.eyebrow || "Start Building" }}
      </p>

      <h3 class="mx-auto max-w-3xl text-4xl font-black leading-tight tracking-[-0.04em] md:text-5xl">
        {{ data.title || "Create a powerful corporate website with flexible visual sections." }}
      </h3>

      <p class="mx-auto max-w-2xl text-sm leading-7 text-white/60">
        {{ data.subtitle || "A premium CTA section for page endings, landing pages, ESG highlights, and partnership prompts." }}
      </p>

      <div class="flex flex-wrap justify-center gap-3">
        <div
          v-if="data.primary_button_text"
          class="rounded-full bg-amber-400 px-5 py-2.5 text-xs font-bold text-black"
        >
          {{ data.primary_button_text }}
        </div>

        <div
          v-if="data.secondary_button_text"
          class="rounded-full border border-white/15 px-5 py-2.5 text-xs font-bold text-white/70"
        >
          {{ data.secondary_button_text }}
        </div>
      </div>

      <div class="grid gap-4 md:grid-cols-2">
        <div
          v-for="(stat, index) in stats"
          :key="index"
          class="rounded-2xl border border-white/10 bg-white/5 p-5"
        >
          <p class="text-3xl font-black">
            {{ stat.value || "00" }}
          </p>

          <p class="mt-1 text-sm font-bold">
            {{ stat.label || "Metric Label" }}
          </p>

          <p class="mt-2 text-xs leading-5 text-white/50">
            {{ stat.description || "Metric description goes here." }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
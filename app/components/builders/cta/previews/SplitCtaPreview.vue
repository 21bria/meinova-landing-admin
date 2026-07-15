<script setup lang="ts">
const props = defineProps<{ data: Record<string, any> }>()

const fallbackStats = [
  { value: "15+", label: "Years Experience", description: "Long-term industry expertise." },
  { value: "03", label: "Operational Sites", description: "Integrated operation areas." },
]

const stats = computed(() =>
  Array.isArray(props.data.stats) && props.data.stats.length
    ? props.data.stats
    : fallbackStats
)
</script>

<template>
  <div class="relative grid overflow-hidden rounded-xl bg-slate-950 p-8 text-white md:grid-cols-[1fr_0.9fr]">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_85%_25%,rgba(20,184,166,0.18),transparent_34%)]"></div>

    <div class="relative z-10 flex flex-col justify-center gap-5">
      <p class="text-[10px] font-black uppercase tracking-[0.35em] text-teal-300">
        {{ data.eyebrow || "Let’s Work Together" }}
      </p>

      <h3 class="max-w-xl text-4xl font-black leading-tight tracking-[-0.04em]">
        {{ data.title || "Ready to build a stronger digital presence?" }}
      </h3>

      <p class="max-w-xl text-sm leading-7 text-white/60">
        {{ data.subtitle || "Connect with our team and explore how this platform can support your company profile and business growth." }}
      </p>

      <div class="flex flex-wrap gap-3">
        <div
          v-if="data.primary_button_text"
          class="rounded-full bg-teal-400 px-5 py-2.5 text-xs font-bold text-slate-950"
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
    </div>

    <div class="relative z-10 grid content-center gap-4">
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
</template>
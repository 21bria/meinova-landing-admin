<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()
</script>

<template>
  <div class="relative min-h-[360px] overflow-hidden rounded-xl bg-black text-white">
    <img
      v-if="data.background_image"
      :src="data.background_image"
      class="absolute inset-0 h-full w-full object-cover"
    />

    <div
      v-else
      class="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-black"
    ></div>

    <div class="absolute inset-0 bg-black/60"></div>
    <div class="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent"></div>

    <div class="relative z-10 grid min-h-[360px] max-w-2xl content-center gap-5 p-8">
      <p class="text-[10px] font-black uppercase tracking-[0.35em] text-white/60">
        {{ data.eyebrow || "Explore More" }}
      </p>

      <h3 class="text-4xl font-black leading-tight tracking-[-0.04em]">
        {{ data.title || "Discover our projects, services, and company capabilities." }}
      </h3>

      <p class="max-w-xl text-sm leading-7 text-white/65">
        {{ data.subtitle || "Use this CTA when you want a strong visual background with a clear call-to-action." }}
      </p>

      <div class="flex flex-wrap gap-3">
        <div
          v-if="data.primary_button_text"
          class="rounded-full bg-white px-5 py-2.5 text-xs font-bold text-slate-950"
        >
          {{ data.primary_button_text }}
        </div>

        <div
          v-if="data.secondary_button_text"
          class="rounded-full border border-white/20 px-5 py-2.5 text-xs font-bold text-white"
        >
          {{ data.secondary_button_text }}
        </div>
      </div>
    </div>
  </div>
</template>
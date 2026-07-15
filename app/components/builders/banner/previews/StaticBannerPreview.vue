<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()
</script>

<template>
  <div class="relative overflow-hidden rounded-xl border bg-background text-foreground">
    <div
      v-if="data.image"
      class="relative min-h-[280px]"
    >
      <img
        :src="data.image"
        class="absolute inset-0 h-full w-full object-cover"
      />

      <div class="absolute inset-0 bg-black/45" />

      <div class="relative z-10 grid min-h-[280px] content-center gap-4 p-8 text-white">
        <p class="text-[10px] font-black uppercase tracking-[0.35em] text-cyan-300">
          {{ data.eyebrow || "Banner" }}
        </p>

        <h3 class="max-w-3xl text-4xl font-black tracking-[-0.04em]">
          {{ data.title || "Static visual banner for campaigns and page highlights." }}
        </h3>

        <p class="max-w-2xl text-sm leading-7 text-white/75">
          {{ data.subtitle || "Use this banner to display visual announcements, campaigns, or important information." }}
        </p>

        <div
          v-if="data.button_text"
          class="w-fit rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground"
        >
          {{ data.button_text }} →
        </div>
      </div>
    </div>

    <div
      v-else
      class="grid min-h-[280px] content-center gap-4 p-8"
    >
      <p class="text-[10px] font-black uppercase tracking-[0.35em] text-cyan-500">
        {{ data.eyebrow || "Banner" }}
      </p>

      <h3 class="max-w-3xl text-4xl font-black tracking-[-0.04em] text-foreground">
        {{ data.title || "Static banner for campaign messages." }}
      </h3>

      <p class="max-w-2xl text-sm leading-7 text-muted-foreground">
        {{ data.subtitle || "Use this banner to highlight announcements, promotions, or important messages." }}
      </p>
    </div>
  </div>
</template>
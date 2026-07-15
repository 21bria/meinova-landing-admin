<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()
</script>

<template>
  <div class="relative overflow-hidden rounded-xl border bg-background p-8 text-foreground">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(14,165,233,0.14),transparent_32%)]" />

    <div class="relative z-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
      <div>
        <p class="text-[10px] font-black uppercase tracking-[0.35em] text-cyan-500">
          {{ data.eyebrow || "Promotion" }}
        </p>

        <h3 class="mt-3 max-w-3xl text-4xl font-black tracking-[-0.04em]">
          {{ data.title || "Promote your service, product, or campaign." }}
        </h3>

        <p class="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
          {{ data.subtitle || "Use this banner for campaigns, service highlights, product launches, or call-to-action content." }}
        </p>
      </div>

      <div class="flex gap-3">
        <div
          v-if="data.button_text"
          class="rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground"
        >
          {{ data.button_text }} →
        </div>
      </div>
    </div>
  </div>
</template>
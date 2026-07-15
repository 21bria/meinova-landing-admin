<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()
</script>

<template>
  <div class="grid gap-5 md:grid-cols-[360px_1fr]">
    <div class="overflow-hidden rounded-2xl border bg-card text-card-foreground">
      <div class="aspect-[3/5] bg-muted">
        <img
          v-if="data.image"
          :src="data.image"
          class="h-full w-full object-cover"
        />

        <div
          v-else
          class="grid h-full place-items-center text-sm text-muted-foreground"
        >
          Vertical Banner Image
        </div>
      </div>

      <div class="grid gap-3 p-5">
        <p class="text-[10px] font-black uppercase tracking-[0.35em] text-emerald-500">
          {{ data.eyebrow || "Campaign" }}
        </p>

        <h3 class="text-2xl font-black leading-tight">
          {{ data.title || "Vertical banner for campaign visuals." }}
        </h3>

        <p class="text-sm leading-7 text-muted-foreground">
          {{ data.subtitle || "Best for side visuals, ESG campaigns, career promotion, or page highlights." }}
        </p>

        <div
          v-if="data.button_text"
          class="w-fit rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground"
        >
          {{ data.button_text }} →
        </div>
      </div>
    </div>

    <div class="rounded-2xl border bg-background p-8 text-muted-foreground">
      This layout is ideal when the banner image needs to stand vertically beside page content.
    </div>
  </div>
</template>
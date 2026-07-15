<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()
</script>

<template>
  <div
    class="relative overflow-hidden rounded-xl border bg-background p-10 text-center text-foreground"
  >
    <div
      class="absolute inset-x-10 top-0 h-40 rounded-full bg-blue-500/10 blur-3xl"
    />

    <div class="relative mx-auto grid max-w-3xl gap-4">
      <p
        class="text-[10px] font-black uppercase tracking-[0.35em] text-blue-600"
      >
        {{ data.eyebrow || "Overview" }}
      </p>

      <h3
        class="mx-auto max-w-2xl text-4xl font-black leading-tight tracking-[-0.04em] text-foreground"
      >
        {{ data.title || "Centered content for simple and focused messages." }}
      </h3>

      <p
        class="mx-auto max-w-2xl text-sm leading-7 text-muted-foreground"
      >
        {{
          data.subtitle ||
          "Use centered content when you need a short introduction, mission statement, or page summary without visual distractions."
        }}
      </p>

      <div
        v-if="data.primary_button_text"
        class="mx-auto mt-2 w-fit rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground"
      >
        {{ data.primary_button_text }} →
      </div>
    </div>
  </div>
</template>
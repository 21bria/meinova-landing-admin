<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()
</script>

<template>
  <div class="relative overflow-hidden rounded-xl border bg-background px-8 py-14 text-center text-foreground">
    <div class="absolute inset-x-10 top-0 h-40 rounded-full bg-cyan-500/10 blur-3xl" />

    <div class="relative z-10 mx-auto grid max-w-3xl gap-5">
      <p class="text-[10px] font-black uppercase tracking-[0.35em] text-cyan-500">
        {{ data.eyebrow || "Ready to Start?" }}
      </p>

      <h3 class="text-4xl font-black leading-tight tracking-[-0.04em] text-foreground md:text-5xl">
        {{ data.title || "Build your corporate website with confidence." }}
      </h3>

      <p class="mx-auto max-w-2xl text-sm leading-7 text-muted-foreground">
        {{
          data.subtitle ||
          "Create pages, manage content, and publish faster with a flexible CMS."
        }}
      </p>

      <div class="flex flex-wrap justify-center gap-3">
        <div v-if="data.primary_button_text"
          class="rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground">
          {{ data.primary_button_text }}
        </div>

        <div v-if="data.secondary_button_text"
          class="rounded-full border bg-background px-5 py-2.5 text-xs font-bold text-foreground">
          {{ data.secondary_button_text }}
        </div>
      </div>
    </div>
  </div>
</template>
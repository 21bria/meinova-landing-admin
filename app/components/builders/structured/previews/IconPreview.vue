<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()

const fallbackItems = [
  {
    icon: "⚡",
    title: "Innovation",
    description: "Delivering modern digital solutions.",
  },
  {
    icon: "🛡",
    title: "Safety",
    description: "Maintaining safe and accountable operations.",
  },
  {
    icon: "🌱",
    title: "Sustainability",
    description: "Supporting responsible growth.",
  },
]
</script>

<template>
  <div class="rounded-xl border bg-background p-8">
    <div class="text-center">
      <p class="text-[10px] font-black uppercase tracking-[0.35em] text-primary">
        {{ data.header?.eyebrow || "Core Values" }}
      </p>

      <h3 class="mt-3 text-4xl font-black">
        {{ data.header?.title || "What Drives Us Forward" }}
      </h3>
    </div>

    <div class="mt-8 grid gap-4 md:grid-cols-3">
      <div
        v-for="(item, index) in (data.items?.length ? data.items : fallbackItems)"
        :key="index"
        class="rounded-2xl border p-6 text-center"
      >
        <div class="text-4xl">
          {{ item.icon || "⚡" }}
        </div>

        <h4 class="mt-4 font-bold">
          {{ item.title }}
        </h4>

        <p class="mt-2 text-sm text-muted-foreground">
          {{ item.description }}
        </p>
      </div>
    </div>
  </div>
</template>
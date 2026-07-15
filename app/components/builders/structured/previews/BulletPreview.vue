<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()

const fallbackItems = [
  {
    title: "People & Leadership",
    description:
      "Empowering teams through collaboration, development, and strong leadership.",
  },
  {
    title: "Innovation & Growth",
    description:
      "Driving progress through technology, creativity, and continuous improvement.",
  },
  {
    title: "Trust & Partnership",
    description:
      "Building long-term relationships through integrity, reliability, and shared success.",
  },
]
</script>

<template>
  <div class="rounded-xl border bg-background p-8">
    <div class="max-w-3xl">
      <p class="text-[10px] font-black uppercase tracking-[0.35em] text-primary">
        {{ data.header?.eyebrow || "Features" }}
      </p>

      <h3 class="mt-3 text-4xl font-black tracking-[-0.04em]">
        {{ data.header?.title || "Platform Capabilities" }}
      </h3>

      <p class="mt-3 text-sm leading-7 text-muted-foreground">
        {{ data.header?.description || "Explore the key capabilities available within the platform." }}
      </p>
    </div>

    <div class="mt-8 space-y-6">
      <div v-for="(item, index) in (data.items?.length ? data.items : fallbackItems)" :key="index" class="flex gap-4">
        <div class="mt-2 h-2.5 w-2.5 rounded-full bg-primary"></div>

        <div>
          <h4 class="font-bold">
            {{ item.title }}
          </h4>

          <p class="mt-1 text-sm text-muted-foreground">
            {{ item.description }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
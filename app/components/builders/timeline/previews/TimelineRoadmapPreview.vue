<script setup lang="ts">
const props = defineProps<{ data: Record<string, any> }>()

const fallbackItems = [
  {
    year: "2020",
    title: "Company Foundation",
    description:
      "Established the organization with a clear vision, strong leadership, and long-term business objectives.",
    status: "Completed",
    badge: "Foundation",
  },
  {
    year: "2023",
    title: "Operational Expansion",
    description:
      "Expanded capabilities, strengthened operations, and increased service coverage across multiple areas.",
    status: "Completed",
    badge: "Growth",
  },
  {
    year: "2026",
    title: "Digital Transformation",
    description:
      "Implemented modern technologies, process automation, and data-driven decision making.",
    status: "In Progress",
    badge: "Innovation",
  },
]

const items = computed(() => {
  const list = Array.isArray(props.data.items) && props.data.items.length
    ? props.data.items
    : fallbackItems

  return [...list].sort((a, b) => Number(a.sort_order ?? 0) - Number(b.sort_order ?? 0))
})
</script>

<template>
  <section class="relative overflow-hidden rounded-xl border bg-background p-8 text-foreground">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(16,185,129,0.14),transparent_34%)]" />

    <div class="relative z-10 grid gap-8">
      <div>
        <p class="text-[10px] font-black uppercase tracking-[0.35em] text-emerald-500">
          {{ data.eyebrow || "Roadmap" }}
        </p>

        <h3 class="mt-3 max-w-3xl text-4xl font-black tracking-[-0.04em]">
         {{ data.title || "Strategic Roadmap & Milestones" }}
        </h3>

        <p class="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
          {{ data.subtitle || "Show key milestones, strategic initiatives, business growth plans, and future objectives in a structured roadmap." }}
        </p>
      </div>

      <div class="grid gap-4">
        <div v-for="(item, index) in items" :key="index"
          class="grid gap-4 rounded-[1.5rem] border bg-card p-5 text-card-foreground shadow-sm md:grid-cols-[140px_1fr_auto]">
          <div>
            <p class="text-3xl font-black tracking-[-0.05em] text-emerald-500">
              {{ item.year || "Year" }}
            </p>

            <p v-if="item.badge" class="mt-2 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">
              {{ item.badge }}
            </p>
          </div>

          <div>
            <h4 class="text-xl font-black">
              {{ item.title || "Roadmap Title" }}
            </h4>

            <p class="mt-2 text-sm leading-7 text-muted-foreground">
              {{ item.description || "Roadmap description goes here." }}
            </p>
          </div>

          <div v-if="item.status"
            class="h-fit rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
            {{ item.status }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
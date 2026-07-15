<script setup lang="ts">
const props = defineProps<{ data: Record<string, any> }>()

const fallbackItems = [
  {
    year: "2018",
    title: "Company Founded",
    description: "The company began its journey with a clear vision for sustainable growth.",
    badge: "Foundation",
    status: "Completed",
    icon: "",
  },
  {
    year: "2021",
    title: "Operational Expansion",
    description: "Expanded operations and strengthened business capabilities.",
    badge: "Expansion",
    status: "Completed",
    icon: "",
  },
  {
    year: "2025",
    title: "Digital Transformation",
    description: "Integrated digital systems to improve operational visibility and efficiency.",
    badge: "Innovation",
    status: "In Progress",
    icon: "",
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
    <div
      class="absolute inset-0 opacity-[0.2] bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:72px_72px]"
    />

    <div class="relative z-10 grid gap-10">
      <div class="max-w-3xl">
        <p class="text-[10px] font-black uppercase tracking-[0.35em] text-orange-500">
          {{ data.eyebrow || "Our Journey" }}
        </p>

        <h3 class="mt-3 text-4xl font-black leading-tight tracking-[-0.04em]">
          {{ data.title || "Milestones & Growth" }}
        </h3>

        <p class="mt-3 text-sm leading-7 text-muted-foreground">
          {{ data.subtitle || "A timeline of important milestones that shaped our company journey." }}
        </p>
      </div>

      <div class="relative grid gap-6">
        <div class="absolute left-6 top-0 hidden h-full w-px bg-border md:block" />

        <div
          v-for="(item, index) in items"
          :key="index"
          class="relative grid gap-4 md:grid-cols-[80px_1fr]"
        >
          <div class="relative z-10 hidden md:grid place-items-start">
            <div class="grid h-12 w-12 place-items-center rounded-full bg-orange-500 text-lg shadow-sm">
              {{ item.icon || "●" }}
            </div>
          </div>

          <div class="rounded-[1.5rem] border bg-card p-6 text-card-foreground shadow-sm">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-3xl font-black tracking-[-0.04em] text-orange-500">
                {{ item.year || "Year" }}
              </span>

              <span
                v-if="item.badge"
                class="rounded-full border bg-background px-3 py-1 text-[11px] font-bold text-muted-foreground"
              >
                {{ item.badge }}
              </span>

              <span
                v-if="item.status"
                class="rounded-full bg-orange-500/10 px-3 py-1 text-[11px] font-bold text-orange-600 dark:text-orange-400"
              >
                {{ item.status }}
              </span>
            </div>

            <h4 class="mt-4 text-2xl font-black leading-tight">
              {{ item.title || "Timeline Title" }}
            </h4>

            <p class="mt-3 text-sm leading-7 text-muted-foreground">
              {{ item.description || "Timeline description goes here." }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
const props = defineProps<{ data: Record<string, any> }>()

const fallbackItems = [
  {
    year: "2018",
    title: "Start",
    description: "Beginning of the company journey.",
    icon: "01",
  },
  {
    year: "2021",
    title: "Growth",
    description: "Expansion and stronger operations.",
    icon: "02",
  },
  {
    year: "2025",
    title: "Digital",
    description: "Digital transformation and integrated systems.",
    icon: "03",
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
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(14,165,233,0.12),transparent_32%)]" />

    <div class="relative z-10 grid gap-10">
      <div class="mx-auto max-w-3xl text-center">
        <p class="text-[10px] font-black uppercase tracking-[0.35em] text-cyan-500">
          {{ data.eyebrow || "Journey" }}
        </p>

        <h3 class="mt-3 text-4xl font-black leading-tight tracking-[-0.04em]">
          {{ data.title || "A Modern Growth Journey" }}
        </h3>

        <p class="mx-auto mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
          {{ data.subtitle || "A horizontal journey layout for transformation, roadmap, and milestones." }}
        </p>
      </div>

      <div class="grid gap-5 md:grid-cols-3">
        <div
          v-for="(item, index) in items"
          :key="index"
          class="relative rounded-[1.5rem] border bg-card p-6 text-card-foreground shadow-sm"
        >
          <div
            v-if="index < items.length - 1"
            class="absolute left-[calc(100%-1rem)] top-10 hidden h-px w-10 bg-border md:block"
          />

          <div class="grid h-14 w-14 place-items-center rounded-full bg-cyan-500 text-sm font-black text-white">
            {{ item.icon || String(index + 1).padStart(2, "0") }}
          </div>

          <p class="mt-6 text-[10px] font-black uppercase tracking-[0.3em] text-cyan-500">
            {{ item.year || "Year" }}
          </p>

          <h4 class="mt-3 text-xl font-black leading-tight">
            {{ item.title || "Journey Title" }}
          </h4>

          <p class="mt-3 text-sm leading-7 text-muted-foreground">
            {{ item.description || "Journey description goes here." }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
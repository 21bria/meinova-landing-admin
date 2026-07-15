<script setup lang="ts">
const props = defineProps<{ data: Record<string, any> }>()

const fallbackItems = [
  {
    year: "2018",
    title: "Company Foundation",
    description: "A visual milestone that represents the beginning of the company journey.",
    image: "",
    badge: "Foundation",
  },
  {
    year: "2025",
    title: "Digital Transformation",
    description: "Modern systems and digital platforms support scalable operations.",
    image: "",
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
    <div class="grid gap-8">
      <div class="mx-auto max-w-3xl text-center">
        <p class="text-[10px] font-black uppercase tracking-[0.35em] text-blue-500">
          {{ data.eyebrow || "Milestones" }}
        </p>

        <h3 class="mt-3 text-4xl font-black leading-tight tracking-[-0.04em]">
          {{ data.title || "Visual Timeline" }}
        </h3>

        <p class="mx-auto mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
          {{ data.subtitle || "Use images to highlight milestones, project progress, or company history." }}
        </p>
      </div>

      <div class="grid gap-5 md:grid-cols-2">
        <div
          v-for="(item, index) in items"
          :key="index"
          class="overflow-hidden rounded-[1.5rem] border bg-card text-card-foreground shadow-sm"
        >
          <div class="aspect-[16/9] bg-muted">
            <img
              v-if="item.image"
              :src="item.image"
              class="h-full w-full object-cover object-center"
            />

            <div
              v-else
              class="grid h-full place-items-center text-sm text-muted-foreground"
            >
              Timeline Image
            </div>
          </div>

          <div class="grid gap-3 p-6">
            <div class="flex flex-wrap items-center gap-2">
              <p class="text-3xl font-black tracking-[-0.05em] text-blue-500">
                {{ item.year || "Year" }}
              </p>

              <span
                v-if="item.badge"
                class="rounded-full border bg-background px-3 py-1 text-[11px] font-bold text-muted-foreground"
              >
                {{ item.badge }}
              </span>
            </div>

            <h4 class="text-2xl font-black leading-tight">
              {{ item.title || "Timeline Title" }}
            </h4>

            <p class="text-sm leading-7 text-muted-foreground">
              {{ item.description || "Timeline description goes here." }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
const props = defineProps<{ data: Record<string, any> }>()

const fallbackItems = [
  {
    title: "Integrity",
    description: "We act with honesty, accountability, and transparency.",
  },
  {
    title: "Safety",
    description: "We protect our people, environment, and communities.",
  },
  {
    title: "Excellence",
    description: "We deliver reliable results through disciplined execution.",
  },
  {
    title: "Growth",
    description: "We continuously improve and develop together.",
  },
]

const items = computed(() =>
  Array.isArray(props.data.items) && props.data.items.length
    ? props.data.items
    : fallbackItems
)
</script>

<template>
  <div class="relative overflow-hidden rounded-xl border bg-background p-8 text-foreground">
    <div class="grid gap-8">
      <div>
        <p class="text-[10px] font-black uppercase tracking-[0.35em] text-orange-500">
          {{ data.eyebrow || "Value Journey" }}
        </p>

        <h3 class="mt-3 max-w-3xl text-4xl font-black tracking-[-0.04em] text-foreground">
          {{ data.title || "Principles that shape our culture." }}
        </h3>

        <p class="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
          {{ data.subtitle || "Use this layout to present values as a progressive journey or leadership principles." }}
        </p>
      </div>

      <div class="grid gap-5">
        <div
          v-for="(item, index) in items"
          :key="index"
          class="grid grid-cols-[auto_1fr] gap-4"
        >
          <div class="grid place-items-start">
            <div class="grid h-12 w-12 place-items-center rounded-full bg-orange-500 text-sm font-black text-white">
              {{ String(Number(index) + 1).padStart(2, "0") }}
            </div>
          </div>

          <div class="rounded-2xl border bg-card p-5 text-card-foreground shadow-sm">
            <h4 class="font-black text-card-foreground">
              {{ item.title || "Value Title" }}
            </h4>

            <p class="mt-2 text-sm leading-7 text-muted-foreground">
              {{ item.description || "Value description goes here." }}
            </p>

            <ul
              v-if="item.points?.length"
              class="mt-3 grid gap-2 text-sm text-muted-foreground"
            >
              <li
                v-for="(point, pointIndex) in item.points"
                :key="pointIndex"
                class="flex gap-2"
              >
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500"></span>
                <span>{{ point }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
const props = defineProps<{ data: Record<string, any> }>()

const fallbackItems = [
  {
    label: "01",
    title: "People First",
    description: "We build a culture that values people, safety, and trust.",
    icon: "👥",
  },
  {
    label: "02",
    title: "Collaboration",
    description: "We work together across teams, functions, and communities.",
    icon: "🤝",
  },
  {
    label: "03",
    title: "Accountability",
    description: "We take ownership of our responsibilities and outcomes.",
    icon: "🛡",
  },
]

const items = computed(() =>
  Array.isArray(props.data.items) && props.data.items.length
    ? props.data.items
    : fallbackItems
)
</script>

<template>
  <div class="relative overflow-hidden rounded-xl bg-black p-8 text-white">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.18),transparent_34%)]"></div>
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_90%_75%,rgba(20,184,166,0.16),transparent_30%)]"></div>
    <div class="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:72px_72px]"></div>

    <div class="relative z-10 grid gap-8">
      <div class="max-w-3xl">
        <p class="text-[10px] font-black uppercase tracking-[0.35em] text-cyan-300">
          {{ data.eyebrow || "Company Culture" }}
        </p>

        <h3 class="mt-3 text-4xl font-black tracking-[-0.04em]">
          {{ data.title || "The culture behind how we work." }}
        </h3>

        <p class="mt-3 text-sm leading-7 text-white/60">
          {{ data.subtitle || "Use this layout for career pages, people values, internal culture, and team principles." }}
        </p>
      </div>

      <div class="grid gap-4 md:grid-cols-3">
        <div
          v-for="(item, index) in items"
          :key="index"
          class="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur"
        >
          <div class="flex items-center justify-between">
            <div class="text-3xl">
              {{ item.icon || "✨" }}
            </div>

            <p class="text-[10px] font-black uppercase tracking-[0.25em] text-white/40">
              {{ item.label || String(Number(index) + 1).padStart(2, "0") }}
            </p>
          </div>

          <h4 class="mt-5 text-xl font-black">
            {{ item.title || "Culture Value" }}
          </h4>

          <p class="mt-3 text-sm leading-6 text-white/60">
            {{ item.description || "Culture value description goes here." }}
          </p>

          <div
            v-if="item.points?.length"
            class="mt-4 grid gap-2"
          >
            <div
              v-for="(point, pointIndex) in item.points"
              :key="pointIndex"
              class="flex gap-2 text-sm text-white/55"
            >
              <span class="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-300"></span>
              <span>{{ point }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
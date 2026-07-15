<script setup lang="ts">
const props = defineProps<{ data: Record<string, any> }>()

const fallbackItems = [
  {
    icon: "🛡",
    title: "Integrity",
    description: "Doing the right thing with transparency and accountability.",
  },
  {
    icon: "🌱",
    title: "Sustainability",
    description: "Supporting responsible growth and long-term value creation.",
  },
  {
    icon: "⚡",
    title: "Innovation",
    description: "Driving continuous improvement through modern thinking.",
  },
  {
    icon: "🤝",
    title: "Collaboration",
    description: "Working together with trust, respect, and shared purpose.",
  },
]

const items = computed(() =>
  Array.isArray(props.data.items) && props.data.items.length
    ? props.data.items
    : fallbackItems
)
</script>

<template>
  <div class="relative overflow-hidden rounded-xl border bg-slate-950 p-8 text-white">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_85%_25%,rgba(20,184,166,0.18),transparent_34%)]"></div>

    <div class="relative z-10 grid gap-8">
      <div class="mx-auto max-w-3xl text-center">
        <p class="text-[10px] font-black uppercase tracking-[0.35em] text-teal-300">
          {{ data.eyebrow || "Our Values" }}
        </p>

        <h3 class="mt-3 text-4xl font-black tracking-[-0.04em]">
          {{ data.title || "Values That Guide Every Decision" }}
        </h3>

        <p class="mt-3 text-sm leading-7 text-white/60">
          {{ data.subtitle || "Our values shape how we work, collaborate, and grow together." }}
        </p>
      </div>

      <div class="grid gap-4 md:grid-cols-4">
        <div
          v-for="(item, index) in items"
          :key="index"
          class="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 text-center backdrop-blur"
        >
          <div class="text-4xl">
            {{ item.icon || "✨" }}
          </div>

          <h4 class="mt-4 font-black">
            {{ item.title || "Value Title" }}
          </h4>

          <p class="mt-3 text-sm leading-6 text-white/60">
            {{ item.description || "Value description goes here." }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
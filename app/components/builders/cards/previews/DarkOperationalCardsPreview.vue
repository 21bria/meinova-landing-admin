<script setup lang="ts">
const props = defineProps<{ data: Record<string, any> }>()

const fallbackItems = [
  {
    metric: "01 / Strategy",
    title: "Business Strategy",
    description:
      "Align goals, resources, and execution to support long-term growth.",
    icon: "●",
  },
  {
    metric: "02 / Innovation",
    title: "Innovation & Technology",
    description:
      "Leverage modern solutions to improve efficiency and decision-making.",
    icon: "●",
  },
  {
    metric: "03 / Partnership",
    title: "Trusted Relationships",
    description:
      "Build strong partnerships with clients, stakeholders, and communities.",
    icon: "●",
  },
  {
    metric: "04 / Excellence",
    title: "Operational Excellence",
    description:
      "Deliver consistent results through quality, discipline, and continuous improvement.",
    icon: "●",
  },
]


const selectedColumns = computed(() =>
  Number(props.data.columns ?? 3)
)

const previewItems = computed(() => {
  const realItems = Array.isArray(props.data.items)
    ? props.data.items
    : []

  if (realItems.length) {
    return realItems
  }

  return fallbackItems.slice(
    0,
    selectedColumns.value
  )
})
const accentClass = computed(() => {
  switch (props.data.accent_color) {
    case "emerald":
      return "text-emerald-400"
    case "cyan":
      return "text-cyan-400"
    case "orange":
      return "text-orange-500"
    case "blue":
      return "text-blue-400"
    case "rose":
      return "text-rose-400"
    default:
      return "text-amber-400"
  }
})

const dotClass = computed(() => {
  switch (props.data.accent_color) {
    case "emerald":
      return "bg-emerald-400"
    case "cyan":
      return "bg-cyan-400"
    case "orange":
      return "bg-orange-500"
    case "blue":
      return "bg-blue-400"
    case "rose":
      return "bg-rose-400"
    default:
      return "bg-amber-400"
  }
})

const gridClass = computed(() => {
  switch (Number(props.data.columns ?? 3)) {
    case 2:
      return "md:grid-cols-2"
    case 4:
      return "md:grid-cols-4"
    default:
      return "md:grid-cols-3"
  }
})
</script>

<template>
  <div class="relative overflow-hidden rounded-xl bg-background p-8 text-foreground">
    <div class="mx-auto grid max-w-6xl gap-8">
      <div class="max-w-3xl">
        <p class="text-[10px] font-black uppercase tracking-[0.35em]" :class="accentClass">
         {{ data.eyebrow || "Business Excellence" }}
        </p>

        <h3 class="mt-3 max-w-2xl text-4xl font-black leading-tight tracking-[-0.04em]">
          {{ data.title || "Driving performance through people, innovation, and excellence." }}
        </h3>

        <p v-if="data.subtitle" class="mt-3 text-sm leading-7 text-muted-foreground">
          {{ data.subtitle }}
        </p>
      </div>

      <div class="grid gap-4" :class="gridClass">
        <div v-for="(item, index) in previewItems" :key="index"
          class="
          rounded-[1.3rem]
          border
          border-white/5
          bg-zinc-900
          p-6
          text-white
          shadow-[0_25px_70px_rgba(0,0,0,0.25)]
          ">
          <div class="flex items-center gap-2">
            <span class="h-2.5 w-2.5 rounded-full" :class="dotClass"></span>

            <p class="text-[10px] font-black uppercase tracking-[0.28em]" :class="accentClass">
              {{ item.metric || `0${Number(index) + 1} / Feature` }}
            </p>
          </div>

          <div class="mt-8">
            <div v-if="item.icon && item.icon !== '●'" class="mb-4 text-2xl">
              {{ item.icon }}
            </div>

            <h4 class="text-xl font-black">
              {{ item.title || "Card Title" }}
            </h4>

            <p class="mt-4 text-sm leading-6 text-white/60">
              {{ item.description || "Card description goes here." }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
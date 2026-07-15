<script setup lang="ts">
const props = defineProps<{ data: Record<string, any> }>()

const fallbackItems = [
  {
    metric: "01",
    title: "Clean Structure",
    description: "Simple cards for readable page content.",
  },
  {
    metric: "02",
    title: "Flexible Layout",
    description: "Use two, three, or four columns based on content needs.",
  },
  {
    metric: "03",
    title: "Reusable Section",
    description: "Suitable for values, principles, and feature highlights.",
  },
  {
    metric: "04",
    title: "Scalable Design",
    description: "Designed to support growing content and future page expansion.",
  },
]

// const items = computed(() =>
//     Array.isArray(props.data.items) && props.data.items.length
//         ? props.data.items
//         : fallbackItems
// )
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
            return "text-emerald-500"
        case "cyan":
            return "text-cyan-500"
        case "orange":
            return "text-orange-500"
        case "blue":
            return "text-blue-500"
        case "rose":
            return "text-rose-500"
        default:
            return "text-amber-500"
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
    <div class="rounded-xl border bg-background p-8">
        <div class="mx-auto grid max-w-6xl gap-8">
            <div class="max-w-3xl">
                <p class="text-[10px] font-black uppercase tracking-[0.35em]" :class="accentClass">
                    {{ data.eyebrow || "Highlights" }}
                </p>

                <h3 class="mt-3 text-4xl font-black tracking-[-0.04em]">
                    {{ data.title || "Simple cards for flexible content sections." }}
                </h3>

                <p v-if="data.subtitle" class="mt-3 text-sm leading-7 text-muted-foreground">
                    {{ data.subtitle }}
                </p>
            </div>

            <div class="grid gap-4" :class="gridClass">
                <div v-for="(item, index) in previewItems" :key="index" class="rounded-xl border p-5">
                    <p class="text-xs font-black uppercase tracking-[0.25em]" :class="accentClass">
                        {{ item.metric || String(Number(index) + 1).padStart(2, "0") }}
                    </p>

                    <h4 class="mt-4 font-black">
                        {{ item.title || "Card Title" }}
                    </h4>

                    <p class="mt-2 text-sm leading-6 text-muted-foreground">
                        {{ item.description || "Card description goes here." }}
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>
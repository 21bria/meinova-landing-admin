<script setup lang="ts">
const props = defineProps<{
  data: Record<string, any>
}>()

const fallbackItems = [
  {
    question: "Can this be used for services?",
    answer: "Yes. You can use it to answer service-related questions.",
    category: "Services",
  },
  {
    question: "Can this be used for careers?",
    answer: "Yes. It is suitable for recruitment and career pages.",
    category: "Careers",
  },
  {
    question: "Can the layout be changed?",
    answer: "Yes. You can switch between full, split, and grid layouts.",
    category: "Layout",
  },
  {
    question: "Can I add many questions?",
    answer: "Yes. Add as many FAQ items as needed.",
    category: "CMS",
  },
]

const items = computed(() => {
  return Array.isArray(props.data.items) && props.data.items.length
    ? props.data.items
    : fallbackItems
})

const activeIndex = ref(0)

function toggle(index: number) {
  activeIndex.value = activeIndex.value === index ? -1 : index
}
</script>

<template>
  <section class="relative overflow-hidden rounded-xl border bg-background p-8 text-foreground md:p-10">
    <div
      class="absolute inset-0 opacity-[0.2] bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:72px_72px]"
    />

    <div class="relative z-10 grid gap-8">
      <div class="mx-auto max-w-3xl text-center">
        <p class="text-[10px] font-black uppercase tracking-[0.35em] text-teal-500">
          {{ data.eyebrow || "FAQ" }}
        </p>

        <h3 class="mt-3 text-4xl font-black leading-tight tracking-[-0.04em]">
          {{ data.title || "Frequently Asked Questions" }}
        </h3>

        <p class="mt-3 text-sm leading-7 text-muted-foreground">
          {{
            data.subtitle ||
            "Use two-column FAQ when you need to present many questions in a compact layout."
          }}
        </p>
      </div>

      <div class="grid gap-4 md:grid-cols-2">
        <div
          v-for="(item, index) in items"
          :key="index"
          class="overflow-hidden rounded-[1.3rem] border bg-card text-card-foreground"
        >
          <button
            type="button"
            class="flex w-full items-center justify-between gap-4 p-5 text-left"
            @click="toggle(index)"
          >
            <span class="font-black">
              {{ item.question || "FAQ Question" }}
            </span>

            <span class="shrink-0 text-xl font-black text-teal-500">
              {{ activeIndex === index ? "×" : "+" }}
            </span>
          </button>

          <div
            v-if="activeIndex === index"
            class="px-5 pb-5 text-sm leading-7 text-muted-foreground"
          >
            {{ item.answer || "FAQ answer goes here." }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
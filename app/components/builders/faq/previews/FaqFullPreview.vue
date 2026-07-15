<script setup lang="ts">
const props = defineProps<{
  data: Record<string, any>
}>()

const fallbackItems = [
  {
    question: "What services do you provide?",
    answer: "We provide company profile, CMS, website builder, and digital platform solutions.",
    category: "General",
  },
  {
    question: "Can this section be customized?",
    answer: "Yes. You can update questions, answers, layout, title, subtitle, and button information.",
    category: "CMS",
  },
  {
    question: "Can FAQ be used for careers or services?",
    answer: "Yes. FAQ can be used for recruitment, services, projects, sustainability, or general company information.",
    category: "Usage",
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
      class="absolute inset-0 opacity-[0.22] bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:72px_72px]"
    />

    <div class="relative z-10 mx-auto grid max-w-5xl gap-10">
      <div class="mx-auto max-w-3xl text-center">
        <div
          class="mx-auto w-fit rounded-full border border-teal-500/25 bg-teal-500/10 px-5 py-2 text-[10px] font-black uppercase tracking-[0.35em] text-teal-600 dark:text-teal-300"
        >
          {{ data.eyebrow || "FAQ" }}
        </div>

        <h3 class="mt-5 text-4xl font-black leading-tight tracking-[-0.04em] text-foreground md:text-5xl">
          {{ data.title || "Frequently Asked Questions" }}
        </h3>

        <p
          v-if="data.subtitle"
          class="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground"
        >
          {{ data.subtitle }}
        </p>
      </div>

      <div class="grid gap-4">
        <div
          v-for="(item, index) in items"
          :key="index"
          class="overflow-hidden rounded-[1.5rem] border bg-card text-card-foreground transition"
        >
          <button
            type="button"
            class="flex w-full items-center justify-between gap-4 p-6 text-left"
            @click="toggle(index)"
          >
            <span class="text-lg font-black leading-tight">
              {{ item.question || "FAQ Question" }}
            </span>

            <span class="shrink-0 text-2xl font-black text-teal-500">
              {{ activeIndex === index ? "×" : "+" }}
            </span>
          </button>

          <div
            v-if="activeIndex === index"
            class="px-6 pb-6 text-base leading-8 text-muted-foreground"
          >
            {{ item.answer || "FAQ answer goes here." }}
          </div>
        </div>
      </div>

      <div v-if="data.button_text" class="flex justify-center">
        <a
          :href="data.button_url || '#'"
          class="rounded-full bg-primary px-6 py-3 text-xs font-bold text-primary-foreground"
        >
          {{ data.button_text }} →
        </a>
      </div>
    </div>
  </section>
</template>
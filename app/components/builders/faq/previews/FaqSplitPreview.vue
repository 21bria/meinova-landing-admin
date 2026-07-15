<script setup lang="ts">
const props = defineProps<{
    data: Record<string, any>
}>()

const fallbackItems = [
    {
        question: "How does this FAQ layout work?",
        answer: "This layout places FAQ items beside a title and description area.",
        category: "Layout",
    },
    {
        question: "Can I switch left and right?",
        answer: "Yes. Choose FAQ Left or FAQ Right in the builder layout option.",
        category: "Builder",
    },
    {
        question: "Is it suitable for company websites?",
        answer: "Yes. It works well for careers, services, products, ESG pages, and contact pages.",
        category: "Usage",
    },
]

const items = computed(() => {
    return Array.isArray(props.data.items) && props.data.items.length
        ? props.data.items
        : fallbackItems
})

const activeIndex = ref(0)

const isFaqLeft = computed(() => props.data.layout === "faq_left")

function toggle(index: number) {
    activeIndex.value = activeIndex.value === index ? -1 : index
}
</script>

<template>
    <section class="relative overflow-hidden rounded-xl border bg-background p-8 text-foreground md:p-10">
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(20,184,166,0.12),transparent_32%)]" />

        <div class="relative z-10 grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-start"
            :class="isFaqLeft ? 'md:grid-cols-[1.15fr_0.85fr]' : ''">
            <div class="grid gap-4" :class="isFaqLeft ? 'md:order-2' : 'md:order-1'">
                <p class="text-[10px] font-black uppercase tracking-[0.35em] text-teal-500">
                    {{ data.eyebrow || "FAQ" }}
                </p>

                <h3 class="max-w-xl text-4xl font-black leading-tight tracking-[-0.04em]">
                    {{ data.title || "Questions before getting started?" }}
                </h3>

                <p class="max-w-xl text-sm leading-7 text-muted-foreground">
                    {{
                        data.subtitle ||
                    "Use this section to explain common questions clearly beside a focused FAQ list."
                    }}
                </p>

                <div v-if="data.button_text">
                    <a :href="data.button_url || '#'"
                        class="inline-flex rounded-full bg-primary px-6 py-3 text-xs font-bold text-primary-foreground">
                        {{ data.button_text }} →
                    </a>
                </div>
            </div>

            <div class="grid gap-4" :class="isFaqLeft ? 'md:order-1' : 'md:order-2'">
                <div v-for="(item, index) in items" :key="index"
                    class="overflow-hidden rounded-[1.3rem] border bg-card text-card-foreground">
                    <button type="button" class="flex w-full items-center justify-between gap-4 p-5 text-left"
                        @click="toggle(index)">
                        <span class="font-black">
                            {{ item.question || "FAQ Question" }}
                        </span>

                        <span class="shrink-0 text-xl font-black text-teal-500">
                            {{ activeIndex === index ? "×" : "+" }}
                        </span>
                    </button>

                    <div v-if="activeIndex === index" class="px-5 pb-5 text-sm leading-7 text-muted-foreground">
                        {{ item.answer || "FAQ answer goes here." }}
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
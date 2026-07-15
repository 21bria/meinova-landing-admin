<script setup lang="ts">
const props = defineProps<{ data: Record<string, any> }>()

const fallbackItems = [
    {
        metric: "People",
        title: "Strong Leadership",
        description:
            "Empowering teams through collaboration, development, and effective leadership.",
        icon: "👥",
    },
    {
        metric: "Innovation",
        title: "Continuous Improvement",
        description:
            "Encouraging innovation and new ideas to create long-term value.",
        icon: "💡",
    },
    {
        metric: "Partnership",
        title: "Trusted Relationships",
        description:
            "Building strong partnerships with clients, stakeholders, and communities.",
        icon: "🤝",
    },
    {
        metric: "Excellence",
        title: "Operational Excellence",
        description:
            "Delivering quality, consistency, and sustainable business performance.",
        icon: "⭐",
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
    <div class="relative overflow-hidden rounded-xl border bg-background p-8 text-foreground">
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(16,185,129,0.10),transparent_32%)]" />

        <div
            class="absolute inset-0 opacity-[0.22] bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:64px_64px]" />

        <div class="relative z-10 mx-auto grid max-w-6xl gap-8">
            <div>
                <p class="text-[10px] font-black uppercase tracking-[0.35em]" :class="accentClass">
                    {{ data.eyebrow || "Business Excellence" }}
                </p>

                <h3 class="mt-3 max-w-3xl text-4xl font-black tracking-[-0.04em] text-foreground">
                    {{ data.title || "Building value through people, innovation, and expertise." }}
                </h3>

                <p v-if="data.subtitle" class="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                    {{ data.subtitle }}
                </p>
            </div>

            <div class="grid gap-5" :class="gridClass">
                <div v-for="(item, index) in previewItems" :key="index"
                    class="rounded-[1.5rem] border bg-card p-6 text-card-foreground shadow-[0_20px_60px_rgba(15,23,42,0.05)] dark:shadow-none">
                    <div class="flex items-center gap-3">
                        <div class="text-2xl">
                            {{ item.icon || "✨" }}
                        </div>

                        <p class="text-[10px] font-black uppercase tracking-[0.3em]" :class="accentClass">
                            {{ item.metric || "Category" }}
                        </p>
                    </div>

                    <h4 class="mt-5 text-xl font-black leading-tight text-card-foreground">
                        {{ item.title || "Card Title" }}
                    </h4>

                    <p class="mt-4 text-sm leading-7 text-muted-foreground">
                        {{ item.description || "Card description goes here." }}
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import ExecutiveQuotePreview from "./ExecutiveQuotePreview.vue"
import CenteredQuotePreview from "./CenteredQuotePreview.vue"
import HighlightQuotePreview from "./HighlightQuotePreview.vue"
import ImageQuotePreview from "./ImageQuotePreview.vue"

const props = defineProps<{
    data: Record<string, any>
}>()

const layout = computed(() => props.data?.layout ?? "executive_quote")

const component = computed(() => {
    switch (layout.value) {
        case "centered_quote":
            return CenteredQuotePreview
        case "highlight_quote":
            return HighlightQuotePreview
        case "image_quote":
            return ImageQuotePreview
        default:
            return ExecutiveQuotePreview
    }
})

type Usage = {
    description: string
    tags: string[]
}

const defaultUsage: Usage = {
    description:
        "Best for CEO messages, chairman messages, leadership statements, ESG commitments, and corporate philosophy sections.",
    tags: ["CEO Message", "Leadership", "Statement", "Corporate"],
}

const usageMap: Record<string, Usage> = {
    executive_quote: defaultUsage,
    centered_quote: {
        description:
            "Best for vision statements, mission statements, purpose messages, and short brand commitments.",
        tags: ["Vision", "Mission", "Purpose", "Commitment"],
    },
    highlight_quote: {
        description:
            "Best for ESG statements, safety commitments, company promises, and important highlighted messages.",
        tags: ["ESG", "Safety", "Promise", "Highlight"],
    },
    image_quote: {
        description:
            "Best for leadership pages, management messages, chairman message, and photo-supported quotes.",
        tags: ["Leadership", "Management", "Photo", "Message"],
    },
}

const usage = computed<Usage>(() => usageMap[layout.value] ?? defaultUsage)
</script>

<template>
    <div class="grid gap-3">
        <div class="rounded-2xl border bg-muted/30 p-4">
            <div class="mb-3 flex items-center justify-between">
                <p class="text-sm font-semibold">
                    Live Preview
                </p>

                <span class="rounded-full bg-background px-3 py-1 text-[11px] text-muted-foreground">
                    {{ layout }}
                </span>
            </div>

            <component :is="component" :data="data" />
        </div>

        <div class="rounded-xl border bg-background p-4">
            <p class="text-sm font-semibold">
                Recommended Usage
            </p>

            <p class="mt-1 text-xs leading-5 text-muted-foreground">
                {{ usage.description }}
            </p>

            <div class="mt-3 flex flex-wrap gap-2">
                <span v-for="tag in usage.tags" :key="tag"
                    class="rounded-full border bg-muted px-3 py-1 text-[11px] font-medium text-muted-foreground">
                    {{ tag }}
                </span>
            </div>
        </div>
    </div>
</template>
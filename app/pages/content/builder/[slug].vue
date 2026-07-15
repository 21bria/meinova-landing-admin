<script setup lang="ts">
import draggable from "vuedraggable"
import SectionPreviewRenderer from "@/components/builders/page/SectionPreviewRenderer.vue"

const route = useRoute()
const api = useApi()

const slug = computed(() => String(route.params.slug || ""))

const loading = ref(false)
const saving = ref(false)
const page = ref<any>(null)
const sections = ref<any[]>([])

async function fetchPage() {
    loading.value = true

    try {
        const res: any = await api.request(
            `api/cms/pages/by-slug/${slug.value}/`
        )

        page.value = res
        sections.value = Array.isArray(res.sections)
            ? [...res.sections].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
            : []
    } finally {
        loading.value = false
    }
}

async function saveOrder() {
    saving.value = true

    try {
        const payload = sections.value.map((item, index) => ({
            id: item.id,
            sort_order: index,
        }))

        await api.request("api/cms/sections/reorder/", {
            method: "PATCH",
            body: payload,
        })
    } finally {
        saving.value = false
    }
}

function sectionTitle(section: any) {
    return (
        section.title ||
        section.section_type ||
        "Untitled Section"
    )
}

function sectionSubtitle(section: any) {
    return (
        section.layout_variant ||
        section.data?.layout ||
        section.subtitle ||
        "Section"
    )
}

onMounted(fetchPage)
</script>

<template>
    <div class="grid gap-5">
        <div class="flex items-center justify-between">
            <div>
                <h1 class="text-2xl font-bold">
                    Page Builder
                </h1>

                <p class="text-sm text-muted-foreground">
                    {{ page?.title || slug }}
                </p>
            </div>

            <Button type="button" :disabled="saving" @click="saveOrder">
                {{ saving ? "Saving..." : "Save Order" }}
            </Button>
        </div>

        <div v-if="loading" class="rounded-xl border p-6 text-sm text-muted-foreground">
            Loading page builder...
        </div>

        <div v-else class="grid items-start gap-5 xl:grid-cols-[380px_minmax(0,1fr)]">
            <!-- LEFT: SECTION LAYERS -->
            <div class="sticky top-4 self-start rounded-xl border border-dashed bg-background p-4">
                <div class="mb-4">
                    <h2 class="font-semibold">
                        Sections
                    </h2>

                    <p class="text-xs text-muted-foreground">
                        Drag sections to reorder this page.
                    </p>
                </div>

                <draggable v-model="sections" item-key="id" handle=".drag-handle" class="grid gap-3" @end="saveOrder">
                    <template #item="{ element, index }">
                        <div
                            class="rounded-xl border bg-background p-4 transition hover:border-primary/40 hover:shadow-sm">
                            <div class="flex items-start gap-3">
                                <button type="button"
                                    class="drag-handle mt-1 flex h-7 w-7 shrink-0 cursor-grab items-center justify-center rounded-md bg-muted text-xs text-muted-foreground active:cursor-grabbing">
                                    ☰
                                </button>

                                <div
                                    class="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-bold">
                                    {{ Number(index) + 1 }}
                                </div>

                                <div class="min-w-0 flex-1">
                                    <div class="flex items-start justify-between gap-2">
                                        <p class="line-clamp-2 break-words text-sm font-semibold leading-5">
                                            {{ sectionTitle(element) }}
                                        </p>

                                        <span
                                            class="shrink-0 rounded-full bg-muted px-2 py-1 text-[10px] text-muted-foreground">
                                            {{ element.section_type }}
                                        </span>
                                    </div>

                                    <p class="mt-1 line-clamp-1 text-xs text-muted-foreground">
                                        {{ sectionSubtitle(element) }}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </template>
                </draggable>

                <div v-if="!sections.length"
                    class="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">
                    No sections found.
                </div>
            </div>

            <!-- RIGHT: LIVE PAGE PREVIEW -->
            <div class="p-4">
                <div class="mx-auto w-full max-w-5xl rounded-2xl border bg-muted/20 p-4">
                    <div class="mb-4 flex items-center justify-between">
                        <div>
                            <h2 class="font-semibold">
                                Live Page Preview
                            </h2>

                            <p class="text-xs text-muted-foreground">
                                Preview follows the current section order.
                            </p>
                        </div>

                        <span v-if="saving" class="text-xs text-muted-foreground">
                            Saving order...
                        </span>
                    </div>

                    <div class="grid gap-5">
                        <div v-for="section in sections" :key="section.id">
                            <div class="mb-3 flex items-center gap-2">
                                <span class="text-xs font-medium text-muted-foreground">
                                    {{ section.section_type }}
                                </span>

                                <span class="text-xs text-muted-foreground/50">
                                    •
                                </span>

                                <span class="text-xs text-muted-foreground">
                                    {{ sectionTitle(section) }}
                                </span>
                            </div>

                            <div class="mx-auto w-full max-w-7xl">
                                <!-- nanti  ganti ini dengan renderer asli -->
                                <!-- <pre class="max-h-80 overflow-auto rounded-xl bg-muted p-4 text-xs">
                                {{ section }}
                                </pre> -->
                                <SectionPreviewRenderer :section="section" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
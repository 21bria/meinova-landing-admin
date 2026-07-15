<script setup lang="ts">
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
const api = useApi()
import ContentSplitPreviewRenderer from "./previews/ContentSplitPreviewRenderer.vue"

const model = defineModel<Record<string, any>>({
    default: {
        eyebrow: "",
        primary_button_text: "",
        primary_button_url: "",
        data: {
            layout: "split-right",
            theme: "light",
        },
    },
})
const hasImage = computed(() =>
    ["split-right", "split-left"].includes(
        model.value.data?.layout ?? ""
    )
)

const hasCollage = computed(
    () => model.value.data?.layout === "image-collage"
)
function update(key: string, value: any) {
    model.value = {
        ...model.value,
        [key]: value,
    }
}

function updateData(key: string, value: any) {
    model.value = {
        ...model.value,
        data: {
            ...(model.value.data ?? {}),
            [key]: value,
        },
    }
}

async function uploadImage(event: Event) {
    const input = event.target as HTMLInputElement
    const file = input.files?.[0]

    if (!file) return

    const fd = new FormData()
    fd.append("file", file)
    fd.append("folder", "content")

    const res: any = await api.request(
        "api/cms/section-images/upload/",
        {
            method: "POST",
            body: fd,
        }
    )

    updateData("image", res.url)
}

function collageImages() {
    return Array.isArray(model.value.data?.collage_images)
        ? model.value.data.collage_images
        : []
}

async function uploadCollageImage(
    index: number,
    event: Event
) {
    const input = event.target as HTMLInputElement
    const file = input.files?.[0]

    if (!file) return

    const fd = new FormData()
    fd.append("file", file)
    fd.append("folder", "content")

    const res: any = await api.request(
        "api/cms/section-images/upload/",
        {
            method: "POST",
            body: fd,
        }
    )

    const next = [...collageImages()]
    next[index] = { url: res.url }

    updateData("collage_images", next)
}

</script>

<template>
    <div class="grid gap-5 rounded-2xl border p-5">
        <div>
            <h3 class="font-semibold">
                Split Content Builder
            </h3>

            <p class="text-xs text-muted-foreground">
                Build two-column content for about, ESG, career intro, company overview, and static page sections.
            </p>
        </div>

        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div class="grid gap-2">
                <label class="text-sm font-medium">Layout</label>

                <Select :model-value="model.data?.layout ?? 'split-right'"
                    @update:model-value="updateData('layout', $event as string)">
                    <SelectTrigger class="w-full">
                        <SelectValue placeholder="Select layout style" />
                    </SelectTrigger>

                    <SelectContent>
                        <SelectGroup>
                            <SelectItem value="editorial-text">
                                Editorial Text Only
                            </SelectItem>

                            <SelectItem value="two-column">
                                Two Column Content
                            </SelectItem>

                            <SelectItem value="image-collage">
                                Image Collage + Text
                            </SelectItem>

                            <SelectItem value="split-right">
                                Text Left, Image Right
                            </SelectItem>

                            <SelectItem value="split-left">
                                Image Left, Text Right
                            </SelectItem>

                            <SelectItem value="centered">
                                Centered Content
                            </SelectItem>

                            <SelectItem value="full-width">
                                Full Width Content
                            </SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>
            <div class="grid gap-2">
                <label class="text-sm font-medium">Eyebrow</label>
                <Input :model-value="model.eyebrow ?? ''" placeholder="About Us"
                    @update:model-value="update('eyebrow', $event)" />
            </div>
        </div>

        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div class="grid gap-2">
                <label class="text-sm font-medium">Button Text</label>

                <Input :model-value="model.primary_button_text ?? ''" placeholder="Learn More"
                    @update:model-value="update('primary_button_text', $event)" />
            </div>

            <div class="grid gap-2">
                <label class="text-sm font-medium">Button URL</label>

                <Input :model-value="model.primary_button_url ?? ''" placeholder="/company/about"
                    @update:model-value="update('primary_button_url', $event)" />
            </div>
        </div>



        <!-- <div v-if="hasImage" class="grid gap-3">
            <label class="text-sm font-medium">
                Section Image
            </label>

            <div class="aspect-[8/3] overflow-hidden rounded-xl border bg-muted">
                <img v-if="model.data?.image" :src="model.data.image"
                    class="h-full w-full object-cover object-center" />

                <div v-else class="grid h-full place-items-center text-xs text-muted-foreground">
                    Upload Image
                </div>
            </div>

            <input type="file" accept="image/*" class="block w-full text-sm" @change="uploadImage" />

            <Input :model-value="model.data?.image ?? ''" readonly placeholder="Uploaded image URL" />
        </div> -->

        <div v-if="hasImage" class="grid gap-3">
            <label class="text-sm font-medium">
                Background / Visual Image
            </label>

            <div class="grid gap-4 md:grid-cols-[180px_1fr]">
                <div class="aspect-[8/5] overflow-hidden rounded-xl border bg-muted">
                    <img v-if="model.data?.image" :src="model.data.image"
                        class="h-full w-full object-cover object-center" />

                    <div v-else class="grid h-full place-items-center text-xs text-muted-foreground">
                        No Image
                    </div>
                </div>

                <div class="grid content-start gap-3">
                    <input type="file" accept="image/*" class="block w-full text-sm" @change="uploadImage" />
                    <Input :model-value="model.data?.image ?? ''" readonly placeholder="Uploaded image URL" />
                </div>
            </div>
        </div>

        <div v-if="hasCollage" class="grid gap-4">
            <label class="text-sm font-medium">
                Collage Images
            </label>

            <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div v-for="index in 2" :key="index" class="grid gap-2">
                    <div class="aspect-[6/4] overflow-hidden rounded-xl border bg-muted">
                        <img v-if="collageImages()[index - 1]?.url" :src="collageImages()[index - 1]?.url"
                            class="h-full w-full object-cover object-center" />

                        <span v-else class="grid h-full place-items-center text-xs text-muted-foreground">
                            Image {{ index }}
                        </span>
                    </div>

                    <input type="file" accept="image/*" class="block w-full text-sm"
                        @change="uploadCollageImage(index - 1, $event)" />
                </div>
            </div>
        </div>

        <ContentSplitPreviewRenderer :data="model" />
    </div>
</template>
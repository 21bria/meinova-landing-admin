<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import ValuesPreviewRenderer from "./previews/ValuesPreviewRenderer.vue"

const config = useRuntimeConfig()
const uploadingImage = ref(false)
const imageInputRef = ref<HTMLInputElement | null>(null)

type ValueItem = {
  label: string
  title: string
  description: string
  icon: string
  points: string[]
}

const model = defineModel<Record<string, any>>({
  default: {
    layout: "core_values",
    eyebrow: "",
    title: "",
    subtitle: "",
    image: "",
    items: [],
  },
})

const isCoreValues = computed(() => {
  return (model.value.layout ?? "core_values") === "core_values"
})

const imagePreview = computed(() => {
  return model.value.image || ""
})

async function uploadCoreValueImage(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]

  if (!file) return

  uploadingImage.value = true

  try {
    const token = useCookie("access").value
    const fd = new FormData()

    fd.append("file", file)

    const apiBase = config.public.apiBaseUrl || "http://kawi.localhost:8000"

    const res = await fetch(`${apiBase}/api/landing/tinymce/upload-section-image/`, {
      method: "POST",
      headers: token
        ? {
          Authorization: `Bearer ${token}`,
        }
        : {},
      body: fd,
    })

    if (!res.ok) {
      throw new Error("Image upload failed")
    }

    const data = await res.json()

    update("image", data.location)
  } finally {
    uploadingImage.value = false

    if (imageInputRef.value) {
      imageInputRef.value.value = ""
    }
  }
}

function removeCoreValueImage() {
  update("image", "")

  if (imageInputRef.value) {
    imageInputRef.value.value = ""
  }
}
function update(key: string, value: any) {
  model.value = {
    ...model.value,
    [key]: value,
  }
}

function items(): ValueItem[] {
  return Array.isArray(model.value.items) ? model.value.items : []
}

function sync(nextItems: ValueItem[]) {
  update("items", nextItems)
}

function createItem(): ValueItem {
  return {
    label: "",
    title: "",
    description: "",
    icon: "",
    points: [""],
  }
}

function addItem() {
  sync([...items(), createItem()])
}

function removeItem(index: number) {
  sync(items().filter((_, i) => i !== Number(index)))
}

function updateItem(index: number, key: keyof ValueItem, value: any) {
  const next: ValueItem[] = items().map((item) => ({
    label: item.label ?? "",
    title: item.title ?? "",
    description: item.description ?? "",
    icon: item.icon ?? "",
    points: Array.isArray(item.points) ? item.points : [],
  }))

  const current = next[index] ?? createItem()

  next[index] = {
    ...current,
    [key]: value,
  }

  sync(next)
}

function addPoint(index: number) {
  const item = items()[index] ?? createItem()
  updateItem(index, "points", [...(item.points ?? []), ""])
}

function updatePoint(index: number, pointIndex: number, value: string) {
  const item = items()[index] ?? createItem()
  const points = [...(item.points ?? [])]

  points[pointIndex] = value

  updateItem(index, "points", points)
}

function removePoint(index: number, pointIndex: number) {
  const item = items()[index] ?? createItem()
  const points = [...(item.points ?? [])].filter((_, i) => i !== pointIndex)

  updateItem(index, "points", points)
}
</script>

<template>
  <div class="grid gap-5 rounded-2xl border p-5">
    <div class="flex items-center justify-between">
      <div>
        <h3 class="font-semibold">
          Values Builder
        </h3>

        <p class="text-xs text-muted-foreground">
          Use for mission, vision, core values, ESG values, or company culture.
        </p>
      </div>

      <Button type="button" variant="outline" size="sm" @click="addItem">
        + Add Value
      </Button>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div class="grid gap-2">
        <label class="text-sm font-medium">Layout</label>

        <Select :model-value="model.layout ?? 'core_values'" @update:model-value="update('layout', $event)">
          <SelectTrigger class="w-full">
            <SelectValue placeholder="Select layout" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="core_values">Core Values</SelectItem>
              <SelectItem value="icon_values">Icon Values</SelectItem>
              <SelectItem value="timeline_values">Timeline Values</SelectItem>
              <SelectItem value="culture_values">Culture Values</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Eyebrow</label>

        <Input :model-value="model.eyebrow ?? ''" placeholder="Core Value"
          @update:model-value="update('eyebrow', String($event))" />
      </div>
    </div>

    <div class="grid gap-2">
      <label class="text-sm font-medium">Title</label>

      <Input :model-value="model.title ?? ''" placeholder="Values That Guide Every Decision"
        @update:model-value="update('title', String($event))" />
    </div>

    <div class="grid gap-2">
      <label class="text-sm font-medium">Subtitle</label>

      <Textarea :model-value="model.subtitle ?? ''" rows="3"
        placeholder="Describe your company values, culture, or principles."
        @update:model-value="update('subtitle', String($event))" />
    </div>

    <div v-if="isCoreValues" class="grid gap-3 rounded-xl border bg-muted/30 p-4">
      <label class="text-sm font-medium">
        Core Values Image
      </label>

      <div class="grid gap-4 md:grid-cols-[180px_1fr]">
        <div class="aspect-[8/5] overflow-hidden rounded-xl border bg-muted">
          <img v-if="imagePreview" :src="imagePreview" class="h-full w-full object-cover object-center" />

          <div v-else class="grid h-full place-items-center text-xs text-muted-foreground">
            No Image
          </div>
        </div>

        <div class="grid content-start gap-3">
          <input ref="imageInputRef" type="file" accept="image/*" class="block w-full text-sm"
            @change="uploadCoreValueImage" />

          <Input :model-value="model.image ?? ''" readonly placeholder="Uploaded image URL" />

          <div class="flex gap-2">
            <Button v-if="imagePreview" type="button" variant="outline" size="sm" class="text-destructive"
              @click="removeCoreValueImage">
              Remove
            </Button>

            <span v-if="uploadingImage" class="text-xs text-muted-foreground">
              Uploading...
            </span>
          </div>
        </div>
      </div>
    </div>


    <div class="grid gap-4">
      <div class="flex items-center justify-between">
        <h4 class="font-semibold">
          Values
        </h4>

        <Button type="button" variant="outline" size="sm" @click="addItem">
          + Add Value
        </Button>
      </div>

      <div v-for="(item, index) in items()" :key="index" class="grid gap-4 rounded-xl border p-4">
        <div class="flex items-center justify-between">
          <p class="text-sm font-semibold">
            Value {{ Number(index) + 1 }}
          </p>

          <Button type="button" variant="ghost" size="sm" class="text-destructive" @click="removeItem(Number(index))">
            Remove
          </Button>
        </div>

        <Input :model-value="item.label ?? ''" placeholder="G"
          @update:model-value="updateItem(Number(index), 'label', String($event))" />

        <Input :model-value="item.title ?? ''" placeholder="Growth"
          @update:model-value="updateItem(Number(index), 'title', String($event))" />

        <Textarea :model-value="item.description ?? ''" rows="3" placeholder="Short value description"
          @update:model-value="updateItem(Number(index), 'description', String($event))" />

        <Input :model-value="item.icon ?? ''" placeholder="Icon / Emoji, example: 🌱"
          @update:model-value="updateItem(Number(index), 'icon', String($event))" />

        <div class="grid gap-2">
          <div class="flex items-center justify-between">
            <label class="text-sm font-medium">
              Points
            </label>

            <Button type="button" variant="outline" size="sm" @click="addPoint(Number(index))">
              + Add Point
            </Button>
          </div>

          <div v-for="(point, pointIndex) in item.points ?? []" :key="pointIndex" class="flex gap-2">
            <Input :model-value="point" placeholder="Value point"
              @update:model-value="updatePoint(Number(index), Number(pointIndex), String($event))" />

            <Button type="button" variant="ghost" size="sm" class="text-destructive"
              @click="removePoint(Number(index), Number(pointIndex))">
              Remove
            </Button>
          </div>
        </div>
      </div>

      <div v-if="!items().length" class="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">
        No values yet. Click Add Value.
      </div>
    </div>

    <ValuesPreviewRenderer :data="model" />
  </div>
</template>
<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import TimelinePreviewRenderer from "./previews/TimelinePreviewRenderer.vue"

const api = useApi()

type TimelineItem = {
  year: string
  title: string
  description: string
  image: string
  badge: string
  status: string
  icon: string
  sort_order: number
}

const hasImageUpload = computed(() => {
  return model.value.layout === "image_timeline"
})

const model = defineModel<Record<string, any>>({
  default: {
    layout: "company_history",
    eyebrow: "Our Journey",
    title: "Milestones & Growth",
    subtitle: "",
    items: [],
  },
})

function update(key: string, value: any) {
  model.value = {
    ...model.value,
    [key]: value,
  }
}

function items(): TimelineItem[] {
  return Array.isArray(model.value.items) ? model.value.items : []
}

function sync(nextItems: TimelineItem[]) {
  update("items", nextItems)
}

function createItem(): TimelineItem {
  return {
    year: "",
    title: "",
    description: "",
    image: "",
    badge: "",
    status: "",
    icon: "",
    sort_order: 0,
  }
}

function addItem() {
  sync([...items(), createItem()])
}

function removeItem(index: number) {
  sync(items().filter((_, i) => i !== Number(index)))
}

function updateItem(index: number, key: keyof TimelineItem, value: any) {
  const next: TimelineItem[] = items().map((item) => ({
    year: item.year ?? "",
    title: item.title ?? "",
    description: item.description ?? "",
    image: item.image ?? "",
    badge: item.badge ?? "",
    status: item.status ?? "",
    icon: item.icon ?? "",
    sort_order: Number(item.sort_order ?? 0),
  }))

  const current = next[index] ?? createItem()

  next[index] = {
    ...current,
    [key]: value,
  }

  sync(next)
}

async function uploadTimelineImage(event: Event, index: number) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]

  if (!file) return

  const fd = new FormData()
  fd.append("file", file)
  fd.append("folder", "timeline")

  const res: any = await api.request("api/cms/section-images/upload/", {
    method: "POST",
    body: fd,
  })

  updateItem(index, "image", res.url)

  input.value = ""
}

function removeTimelineImage(index: number) {
  updateItem(index, "image", "")
}
</script>

<template>
  <div class="grid gap-5 rounded-2xl border p-5">
    <div class="flex items-center justify-between">
      <div>
        <h3 class="font-semibold">
          Timeline Builder
        </h3>

        <p class="text-xs text-muted-foreground">
          Use for company history, milestones, roadmap, ESG progress, and project journey.
        </p>
      </div>

      <Button type="button" variant="outline" size="sm" @click="addItem">
        + Add Timeline
      </Button>
    </div>

    <div class="grid gap-4 md:grid-cols-2">
      <div class="grid gap-2">
        <label class="text-sm font-medium">Layout</label>
        <Select :model-value="model.layout ?? 'company_history'" @update:model-value="update('layout', $event)">
          <SelectTrigger class="w-full">
            <SelectValue placeholder="Select layout" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="company_history">Company History</SelectItem>
              <SelectItem value="modern_journey">Modern Journey</SelectItem>
              <SelectItem value="roadmap">Roadmap Timeline</SelectItem>
              <SelectItem value="image_timeline">Image Timeline</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Eyebrow</label>
        <Input :model-value="model.eyebrow ?? ''" placeholder="Our Journey"
          @update:model-value="update('eyebrow', String($event))" />
      </div>
    </div>

    <div class="grid gap-2">
      <label class="text-sm font-medium">Title</label>
      <Input :model-value="model.title ?? ''" placeholder="Milestones & Growth"
        @update:model-value="update('title', String($event))" />
    </div>

    <div class="grid gap-2">
      <label class="text-sm font-medium">Subtitle</label>
      <Textarea :model-value="model.subtitle ?? ''" rows="3"
        placeholder="Describe your company journey, roadmap, or milestones."
        @update:model-value="update('subtitle', String($event))" />
    </div>

    <div class="grid gap-4">
      <div class="flex items-center justify-between">
        <h4 class="font-semibold">
          Timeline Items
        </h4>

        <Button type="button" variant="outline" size="sm" @click="addItem">
          + Add Timeline
        </Button>
      </div>

      <div v-for="(item, index) in items()" :key="index" class="grid gap-4 rounded-xl border p-4">
        <div class="flex items-center justify-between">
          <p class="text-sm font-semibold">
            Timeline {{ Number(index) + 1 }}
          </p>

          <Button type="button" variant="ghost" size="sm" class="text-destructive" @click="removeItem(Number(index))">
            Remove
          </Button>
        </div>

        <div v-if="hasImageUpload" class="grid gap-4 md:grid-cols-[180px_1fr]">
          <div class="aspect-[8/5] overflow-hidden rounded-xl border bg-muted">
            <img v-if="item.image" :src="item.image" class="h-full w-full object-cover object-center" />

            <div v-else class="grid h-full place-items-center text-xs text-muted-foreground">
              No Image
            </div>
          </div>

          <div class="grid content-start gap-3">
            <input type="file" accept="image/*" class="block w-full text-sm"
              @change="uploadTimelineImage($event, Number(index))" />

            <Input :model-value="item.image ?? ''" readonly placeholder="Uploaded image URL" />

            <Button v-if="item.image" type="button" variant="outline" size="sm" class="w-fit text-destructive"
              @click="removeTimelineImage(Number(index))">
              Remove Image
            </Button>
          </div>
        </div>

        <div class="grid gap-4 md:grid-cols-2">
          <Input :model-value="item.year ?? ''" placeholder="Year / Date, example: 2025"
            @update:model-value="updateItem(Number(index), 'year', String($event))" />

          <Input :model-value="item.badge ?? ''" placeholder="Badge, example: Expansion"
            @update:model-value="updateItem(Number(index), 'badge', String($event))" />

          <Input :model-value="item.title ?? ''" placeholder="Timeline title"
            @update:model-value="updateItem(Number(index), 'title', String($event))" />

          <Input :model-value="item.status ?? ''" placeholder="Status, example: Completed"
            @update:model-value="updateItem(Number(index), 'status', String($event))" />

          <Input :model-value="item.icon ?? ''" placeholder="Icon / Emoji, example: 🚀"
            @update:model-value="updateItem(Number(index), 'icon', String($event))" />

          <Input :model-value="item.sort_order ?? 0" type="number" placeholder="Sort Order"
            @update:model-value="updateItem(Number(index), 'sort_order', Number($event))" />
        </div>

        <Textarea :model-value="item.description ?? ''" rows="3" placeholder="Timeline description"
          @update:model-value="updateItem(Number(index), 'description', String($event))" />
      </div>

      <div v-if="!items().length" class="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">
        No timeline items yet. Click Add Timeline.
      </div>
    </div>

    <TimelinePreviewRenderer :data="model" />
  </div>
</template>
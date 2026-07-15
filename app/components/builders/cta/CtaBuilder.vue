<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import CtaPreviewRenderer from "./previews/CtaPreviewRenderer.vue"

const api = useApi()

type CtaStat = {
  value: string
  label: string
  description: string
}

const model = defineModel<Record<string, any>>({
  default: {
    layout: "centered_cta",
    theme: "dark",
    eyebrow: "",
    title: "",
    subtitle: "",
    primary_button_text: "",
    primary_button_url: "",
    secondary_button_text: "",
    secondary_button_url: "",
    background_image: "",
    stats: [],
  },
})

function update(key: string, value: any) {
  model.value = {
    ...model.value,
    [key]: value,
  }
}

function stats(): CtaStat[] {
  return Array.isArray(model.value.stats) ? model.value.stats : []
}

function createStat(): CtaStat {
  return {
    value: "",
    label: "",
    description: "",
  }
}

function addStat() {
  update("stats", [...stats(), createStat()])
}

function removeStat(index: number) {
  update(
    "stats",
    stats().filter((_, i) => i !== Number(index))
  )
}

function updateStat(index: number, key: keyof CtaStat, value: string) {
  const next: CtaStat[] = stats().map((item) => ({
    value: item.value ?? "",
    label: item.label ?? "",
    description: item.description ?? "",
  }))

  const current = next[index] ?? createStat()

  next[index] = {
    ...current,
    [key]: value,
  }

  update("stats", next)
}

async function uploadBackground(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]

  if (!file) return

  const fd = new FormData()
  fd.append("file", file)
  fd.append("folder", "cta")

  const res: any = await api.request("api/cms/section-images/upload/", {
    method: "POST",
    body: fd,
  })

  update("background_image", res.url)
  input.value = ""
}

// const hasBackgroundImage = computed(() =>
//   ["image_cta", "split_cta", "dark_cta"].includes(model.value.layout)
// )
const hasBackgroundImage = computed(() =>
  ["image_cta", "dark_cta"].includes(model.value.layout)
)

const hasStats = computed(() =>
  ["split_cta", "dark_cta"].includes(model.value.layout)
)
</script>

<template>
  <div class="grid gap-5 rounded-2xl border p-5">
    <div>
      <h3 class="font-semibold">
        CTA Builder
      </h3>

      <p class="text-xs text-muted-foreground">
        Build call-to-action sections for contact, projects, careers, services, partnership, or conversion blocks.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div class="grid gap-2">
        <label class="text-sm font-medium">Layout</label>

        <Select :model-value="model.layout ?? 'centered_cta'" @update:model-value="update('layout', $event)">
          <SelectTrigger class="w-full">
            <SelectValue placeholder="Select layout" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="centered_cta">Centered CTA</SelectItem>
              <SelectItem value="split_cta">Split CTA</SelectItem>
              <SelectItem value="image_cta">Image CTA</SelectItem>
              <SelectItem value="dark_cta">Dark CTA</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Eyebrow</label>
        <Input :model-value="model.eyebrow ?? ''" placeholder="Ready to Start?"
            @update:model-value="update('eyebrow', String($event))" />
      </div>

    </div>

 
    <div class="grid gap-2">
      <label class="text-sm font-medium">Title</label>
      <Input :model-value="model.title ?? ''" placeholder="Build your corporate website with confidence."
        @update:model-value="update('title', String($event))" />
    </div>

    <div class="grid gap-2">
      <label class="text-sm font-medium">Subtitle</label>
      <Textarea :model-value="model.subtitle ?? ''" rows="3"
        placeholder="Create pages, manage content, and publish faster with a flexible CMS."
        @update:model-value="update('subtitle', String($event))" />
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div class="grid gap-2">
        <label class="text-sm font-medium">Primary Button Text</label>
        <Input :model-value="model.primary_button_text ?? ''" placeholder="Contact Us"
          @update:model-value="update('primary_button_text', String($event))" />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Primary Button URL</label>
        <Input :model-value="model.primary_button_url ?? ''" placeholder="/contact"
          @update:model-value="update('primary_button_url', String($event))" />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Secondary Button Text</label>
        <Input :model-value="model.secondary_button_text ?? ''" placeholder="Learn More"
          @update:model-value="update('secondary_button_text', String($event))" />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Secondary Button URL</label>
        <Input :model-value="model.secondary_button_url ?? ''" placeholder="/company/about"
          @update:model-value="update('secondary_button_url', String($event))" />
      </div>
    </div>

    <div v-if="hasBackgroundImage" class="grid gap-3">
      <label class="text-sm font-medium">
        Background / Visual Image
      </label>

      <div class="grid gap-4 md:grid-cols-[180px_1fr]">
        <div class="aspect-[8/5] overflow-hidden rounded-xl border bg-muted">
          <img v-if="model.background_image" :src="model.background_image"
            class="h-full w-full object-cover object-center" />

          <div v-else class="grid h-full place-items-center text-xs text-muted-foreground">
            No Image
          </div>
        </div>

        <div class="grid content-start gap-3">
          <input type="file" accept="image/*" class="block w-full text-sm" @change="uploadBackground" />
          <Input :model-value="model.background_image ?? ''" readonly placeholder="Uploaded image URL" />
        </div>
      </div>
    </div>

    <div v-if="hasStats" class="grid gap-4">
      <div class="flex items-center justify-between">
        <div>
          <h4 class="font-semibold">Mini Stats</h4>
          <p class="text-xs text-muted-foreground">
            Optional metrics for stronger CTA impact.
          </p>
        </div>

        <Button type="button" variant="outline" size="sm" @click="addStat">
          + Add Stat
        </Button>
      </div>

      <div v-for="(stat, index) in stats()" :key="index" class="grid gap-3 rounded-xl border p-4">
        <div class="flex items-center justify-between">
          <p class="text-sm font-medium">
            Stat {{ Number(index) + 1 }}
          </p>

          <Button type="button" variant="ghost" size="sm" class="text-destructive" @click="removeStat(Number(index))">
            Remove
          </Button>
        </div>

        <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Input :model-value="stat.value ?? ''" placeholder="15+"
            @update:model-value="updateStat(Number(index), 'value', String($event))" />

          <Input :model-value="stat.label ?? ''" placeholder="Years Experience"
            @update:model-value="updateStat(Number(index), 'label', String($event))" />
        </div>

        <Textarea :model-value="stat.description ?? ''" rows="2" placeholder="Short stat description."
          @update:model-value="updateStat(Number(index), 'description', String($event))" />
      </div>
    </div>

    <CtaPreviewRenderer :data="model" />
  </div>
</template>
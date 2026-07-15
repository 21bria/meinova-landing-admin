<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import BannerPreviewRenderer from "./previews/BannerPreviewRenderer.vue"

const model = defineModel<Record<string, any>>({
  default: {
    layout: "static_banner",
    eyebrow: "",
    title: "",
    subtitle: "",

    image: "",
    image_url: "",

    button_text: "",
    link_url: "",
    link_target: "_self",

    position: "right",
    sticky: true,
    show_on: "desktop",
    close_button: true,
  },
})

const imageInputRef = ref<HTMLInputElement | null>(null)

const imagePreview = computed(() => {
  return model.value.image || model.value.image_url || ""
})

function update(key: string, value: any) {
  model.value = {
    ...model.value,
    [key]: value,
  }
}

function onImageChange(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]

  if (!file) return

  const reader = new FileReader()

  reader.onload = () => {
    update("image", String(reader.result || ""))
  }

  reader.readAsDataURL(file)
}

function removeImage() {
  update("image", "")
  update("image_url", "")

  if (imageInputRef.value) {
    imageInputRef.value.value = ""
  }
}
</script>

<template>
  <div class="grid gap-5 rounded-2xl border p-5">
    <div>
      <h3 class="font-semibold">
        Banner Builder
      </h3>

      <p class="text-xs text-muted-foreground">
        Use for static banner, promo banner, vertical image banner, or floating side banner.
      </p>
    </div>

    <div class="grid gap-4 md:grid-cols-2">
      <div class="grid gap-2">
        <label class="text-sm font-medium">Layout</label>

        <Select :model-value="model.layout ?? 'static_banner'" @update:model-value="update('layout', $event)">
          <SelectTrigger class="w-full">
            <SelectValue placeholder="Select layout" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="static_banner">Static Banner</SelectItem>
              <SelectItem value="vertical_banner">Vertical Banner</SelectItem>
              <SelectItem value="promo_banner">Promo Banner</SelectItem>
              <SelectItem value="floating_banner">Floating Side Banner</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Eyebrow</label>

        <Input :model-value="model.eyebrow ?? ''" placeholder="Announcement"
          @update:model-value="update('eyebrow', String($event))" />
      </div>
    </div>

    <div class="grid gap-2">
      <label class="text-sm font-medium">Title</label>

      <Input :model-value="model.title ?? ''" placeholder="Promote your campaign or important message"
        @update:model-value="update('title', String($event))" />
    </div>

    <div class="grid gap-2">
      <label class="text-sm font-medium">Subtitle</label>

      <Textarea :model-value="model.subtitle ?? ''" rows="3" placeholder="Short description for this banner."
        @update:model-value="update('subtitle', String($event))" />
    </div>

    <div class="grid gap-4 rounded-xl border bg-muted/30 p-4">
      <div class="flex items-center justify-between">
        <div>
          <h4 class="font-semibold">
            Banner Image
          </h4>

          <p class="text-xs text-muted-foreground">
            Upload image for preview or paste image URL from media/external source.
          </p>
        </div>

        <Button v-if="imagePreview" type="button" variant="ghost" size="sm" class="text-destructive"
          @click="removeImage">
          Remove
        </Button>
      </div>
      <!-- <div class="overflow-hidden rounded-xl border bg-muted">
        <img v-if="imagePreview" :src="imagePreview" class="aspect-[16/5] w-full object-cover object-center" />

        <div v-else class="flex aspect-[16/5] items-center justify-center bg-muted text-sm text-muted-foreground">
          No banner image selected
        </div>
      </div> -->

      <!-- <input ref="imageInputRef" type="file" accept="image/*"
        class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
        @change="onImageChange" /> -->


      <div class="grid gap-4 md:grid-cols-[180px_1fr]">
        <div class="aspect-[8/5] overflow-hidden rounded-xl border bg-muted">
          <img v-if="imagePreview" :src="imagePreview" class="h-full w-full object-cover object-center" />

          <div v-else class="grid h-full place-items-center text-xs text-muted-foreground">
            No Image
          </div>
        </div>

        <div class="grid content-start gap-3">
          <input ref="imageInputRef" type="file" accept="image/*"
            class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            @change="onImageChange" />

          <label class="text-sm font-medium">Image URL</label>

          <Input :model-value="model.image_url ?? ''" placeholder="/media/banner.jpg or https://example.com/banner.jpg"
            @update:model-value="update('image_url', String($event))" />
        </div>
      </div>

      <!-- <div class="grid gap-2">
        <label class="text-sm font-medium">Image URL</label>

        <Input :model-value="model.image_url ?? ''" placeholder="/media/banner.jpg or https://example.com/banner.jpg"
          @update:model-value="update('image_url', String($event))" />
      </div> -->
    </div>

    <div class="grid gap-4 md:grid-cols-2">
      <div class="grid gap-2">
        <label class="text-sm font-medium">Button / Link Text</label>

        <Input :model-value="model.button_text ?? ''" placeholder="Learn More"
          @update:model-value="update('button_text', String($event))" />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Link URL</label>

        <Input :model-value="model.link_url ?? ''" placeholder="/campaign or https://example.com"
          @update:model-value="update('link_url', String($event))" />
      </div>
    </div>

    <div class="grid gap-2">
      <label class="text-sm font-medium">Open Link</label>

      <select :value="model.link_target ?? '_self'" class="h-10 rounded-md border bg-background px-3 text-sm"
        @change="update('link_target', ($event.target as HTMLSelectElement).value)">
        <option value="_self">Same Tab</option>
        <option value="_blank">New Tab</option>
      </select>
    </div>

    <div v-if="model.layout === 'floating_banner'" class="grid gap-4 rounded-xl border bg-muted/30 p-4 md:grid-cols-2">
      <div class="grid gap-2">
        <label class="text-sm font-medium">Position</label>

        <select :value="model.position ?? 'right'" class="h-10 rounded-md border bg-background px-3 text-sm"
          @change="update('position', ($event.target as HTMLSelectElement).value)">
          <option value="left">Left</option>
          <option value="right">Right</option>
          <option value="both">Both</option>
        </select>
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Show On</label>

        <select :value="model.show_on ?? 'desktop'" class="h-10 rounded-md border bg-background px-3 text-sm"
          @change="update('show_on', ($event.target as HTMLSelectElement).value)">
          <option value="desktop">Desktop Only</option>
          <option value="all">All Devices</option>
        </select>
      </div>

      <label class="flex items-center gap-2 text-sm">
        <input type="checkbox" :checked="model.sticky !== false"
          @change="update('sticky', ($event.target as HTMLInputElement).checked)" />

        Sticky on scroll
      </label>

      <label class="flex items-center gap-2 text-sm">
        <input type="checkbox" :checked="model.close_button !== false"
          @change="update('close_button', ($event.target as HTMLInputElement).checked)" />

        Show close button
      </label>
    </div>

    <BannerPreviewRenderer :data="model" />
  </div>
</template>
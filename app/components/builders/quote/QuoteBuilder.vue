<script setup lang="ts">
import { computed, onMounted } from "vue"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import QuotePreviewRenderer from "./previews/QuotePreviewRenderer.vue"

const api = useApi()

function getDefaultModel(): Record<string, any> {
  return {
    layout: "executive_quote",
    theme: "dark",
    eyebrow: "",
    quote: "",
    author_name: "",
    author_position: "",
    photo: "",
    primary_button_text: "",
    primary_button_url: "",
  }
}

const model = defineModel<Record<string, any>>({
  default: () => ({
    layout: "executive_quote",
    theme: "dark",
    eyebrow: "",
    quote: "",
    author_name: "",
    author_position: "",
    photo: "",
    primary_button_text: "",
    primary_button_url: "",
  }),
})

onMounted(() => {
  model.value = {
    ...getDefaultModel(),
    ...(model.value ?? {}),
    layout: model.value?.layout || "executive_quote",
    theme: model.value?.theme || "dark",
  }
})



const activeLayout = computed(() => {
  return model.value?.layout || "executive_quote"
})

const activeTheme = computed(() => {
  return model.value?.theme || "dark"
})

const hasPhoto = computed(() => {
  return ["executive_quote", "image_quote"].includes(activeLayout.value)
})

const hasButton = computed(() => {
  return ["executive_quote", "image_quote"].includes(activeLayout.value)
})

function update(key: string, value: any) {
  model.value = {
    ...getDefaultModel(),
    ...(model.value ?? {}),
    [key]: value,
  }
}

async function uploadPhoto(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]

  if (!file) return

  const fd = new FormData()
  fd.append("file", file)
  fd.append("folder", "quote")

  const res: any = await api.request("api/cms/section-images/upload/", {
    method: "POST",
    body: fd,
  })

  update("photo", res.url)

  input.value = ""
}
</script>

<template>
  <div class="grid gap-5 rounded-2xl border p-5">
    <div>
      <h3 class="font-semibold">
        Quote Builder
      </h3>

      <p class="text-xs text-muted-foreground">
        Build CEO messages, leadership quotes, ESG statements, safety commitments, or corporate philosophy sections.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div class="grid gap-2">
        <label class="text-sm font-medium">Layout</label>

        <Select :model-value="model.layout ?? 'executive_quote'" @update:model-value="update('layout', $event)">
          <SelectTrigger class="w-full">
            <SelectValue placeholder="Select layout" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="executive_quote">Executive Quote</SelectItem>
              <SelectItem value="centered_quote">Centered Quote</SelectItem>
              <SelectItem value="highlight_quote">Highlight Quote</SelectItem>
              <SelectItem value="image_quote">Image Quote</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      
    <div class="grid gap-2">
      <label class="text-sm font-medium">Eyebrow</label>

      <Input
        :model-value="model.eyebrow ?? ''"
        placeholder="CEO Message / ESG Commitment"
        @update:model-value="update('eyebrow', String($event))"
      />
    </div>
    </div>


    <div class="grid gap-2">
      <label class="text-sm font-medium">Quote</label>

      <Textarea
        :model-value="model.quote ?? ''"
        rows="4"
        placeholder="Our commitment is to build a sustainable company that creates long-term value for all stakeholders."
        @update:model-value="update('quote', String($event))"
      />
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div class="grid gap-2">
        <label class="text-sm font-medium">Author Name</label>

        <Input
          :model-value="model.author_name ?? ''"
          placeholder="John Doe"
          @update:model-value="update('author_name', String($event))"
        />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Author Position</label>

        <Input
          :model-value="model.author_position ?? ''"
          placeholder="President Director"
          @update:model-value="update('author_position', String($event))"
        />
      </div>
    </div>

    <div v-if="hasPhoto" class="grid gap-3">
      <label class="text-sm font-medium">
        Author Photo / Visual Image
      </label>

      <div class="grid gap-4 md:grid-cols-[140px_1fr]">
        <div class="aspect-[4/5] overflow-hidden rounded-xl border bg-muted">
          <img
            v-if="model.photo"
            :src="model.photo"
            class="h-full w-full object-cover object-center"
          />

          <div
            v-else
            class="grid h-full place-items-center text-xs text-muted-foreground"
          >
            No Image
          </div>
        </div>

        <div class="grid content-start gap-3">
          <input
            type="file"
            accept="image/*"
            class="block w-full text-sm"
            @change="uploadPhoto"
          />

          <Input
            :model-value="model.photo ?? ''"
            readonly
            placeholder="Uploaded image URL"
          />
        </div>
      </div>
    </div>

    <div
      v-if="hasButton"
      class="grid grid-cols-1 gap-4 md:grid-cols-2"
    >
      <div class="grid gap-2">
        <label class="text-sm font-medium">Button Text</label>

        <Input
          :model-value="model.primary_button_text ?? ''"
          placeholder="Read More"
          @update:model-value="update('primary_button_text', String($event))"
        />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Button URL</label>

        <Input
          :model-value="model.primary_button_url ?? ''"
          placeholder="/company/message"
          @update:model-value="update('primary_button_url', String($event))"
        />
      </div>
    </div>

    <QuotePreviewRenderer :data="model" />
  </div>
</template>
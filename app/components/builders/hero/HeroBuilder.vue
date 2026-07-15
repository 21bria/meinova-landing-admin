<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { Switch } from "@/components/ui/switch"

import HeroPreviewRenderer from "@/components/builders/hero/previews/HeroPreviewRenderer.vue"

const api = useApi()

type HeroSlide = {
  eyebrow: string
  title: string
  subtitle: string
  primary_button_text: string
  primary_button_url: string
  secondary_button_text: string
  secondary_button_url: string
  image: string
}

const multiSlideHeroVariants = [
  "hero_default",
  "hero_split",
  "hero_full_image",
  "hero_creative_split",
  "hero_tactical",
  "hero_career",
]
const showImageUpload = computed(() =>
  [
    "hero_default",
    "hero_split",
    "hero_full_image",
    "hero_creative_split",
    "hero_mining_orbit",
    "hero_career",
  ].includes(String(model.value.variant))
)
const model = defineModel<Record<string, any>>({
  default: {
    variant: "hero_default",
    height: "screen",
    overlay: true,
    video_url: "",
    orbit_labels: ["Ni", "Fe", "MgO", "SiO2"],
    slider_enabled: false,
    autoplay: true,
    autoplay_speed: 5000,
    slides: [],
  },
})

function createSlide(): HeroSlide {
  return {
    eyebrow: "",
    title: "",
    subtitle: "",
    primary_button_text: "",
    primary_button_url: "",
    secondary_button_text: "",
    secondary_button_url: "",
    image: "",
  }
}

function isTrue(value: any) {
  return value === true || value === "true" || value === "True" || value === "TRUE" || value === 1 || value === "1"
}

function update(key: string, value: any) {
  model.value = {
    ...model.value,
    [key]: value,
  }
}

function slides(): HeroSlide[] {
  const current = Array.isArray(model.value.slides) ? model.value.slides : []

  if (!current.length) {
    return [createSlide()]
  }

  return current.map((slide) => ({
    ...createSlide(),
    ...slide,
  }))
}

function syncSlides(nextSlides: HeroSlide[]) {
  update("slides", nextSlides.length ? nextSlides : [createSlide()])
}

const isMultiSlideAllowed = computed(() =>
  multiSlideHeroVariants.includes(String(model.value.variant))
)

const isSliderEnabled = computed(() =>
  isTrue(model.value.slider_enabled)
)

const canAddSlide = computed(() =>
  isMultiSlideAllowed.value
)

const sectionLabel = computed(() =>
  isMultiSlideAllowed.value ? "Hero Slides" : "Hero Content"
)

const sectionDescription = computed(() =>
  isMultiSlideAllowed.value
    ? "Use one slide for a single hero, or enable slider for multiple slides."
    : "This hero layout uses single hero content only."
)

function addSlide() {
  if (!isMultiSlideAllowed.value) return

  const nextSlides = [...slides(), createSlide()]

  model.value = {
    ...model.value,
    slider_enabled: true,
    slides: nextSlides,
  }
}

function removeSlide(index: number) {
  const next = slides().filter((_, i) => i !== index)

  model.value = {
    ...model.value,
    slides: next.length ? next : [createSlide()],
    slider_enabled: next.length > 1 ? true : model.value.slider_enabled,
  }
}

function updateSlide(index: number, key: keyof HeroSlide, value: string) {
  const next = slides()

  next[index] = {
    ...createSlide(),
    ...next[index],
    [key]: value,
  }

  syncSlides(next)
}

async function uploadSlideImage(index: number, event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]

  if (!file) return

  const fd = new FormData()
  fd.append("file", file)
  fd.append("folder", "hero")

  const res: any = await api.request("api/cms/section-images/upload/", {
    method: "POST",
    body: fd,
  })

  updateSlide(index, "image", res.url)
}

function updateOrbitLabels(value: string) {
  update(
    "orbit_labels",
    value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)
  )
}

function handleVariantChange(value: string) {
  const canMulti = multiSlideHeroVariants.includes(value)

  model.value = {
    ...model.value,
    variant: value,
    slider_enabled: canMulti ? isTrue(model.value.slider_enabled) : false,
    slides: canMulti ? slides() : slides().slice(0, 1),
  }
}

function handleSliderChange(value: boolean) {
  if (!isMultiSlideAllowed.value) return

  model.value = {
    ...model.value,
    slider_enabled: value,
    slides: value ? slides() : slides().slice(0, 1),
  }
}
</script>

<template>
  <div class="grid gap-5 rounded-2xl border p-5">
    <div class="flex items-center justify-between gap-4">
      <div>
        <h3 class="font-semibold">Hero Section Builder</h3>
        <p class="text-xs text-muted-foreground">
          Configure hero layouts, content, images, branding, and call-to-action content.
        </p>
      </div>

      <Button
        v-if="isMultiSlideAllowed"
        type="button"
        variant="outline"
        size="sm"
        :disabled="!canAddSlide"
        @click="addSlide"
      >
        + Add Slide
      </Button>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
      <div class="grid gap-2">
        <label class="text-sm font-medium">Hero Layout</label>

        <Select
          :model-value="model.variant ?? 'hero_default'"
          @update:model-value="handleVariantChange($event as string)"
        >
          <SelectTrigger class="w-full">
            <SelectValue placeholder="Select layout style" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectItem value="hero_default">Default Hero</SelectItem>
              <SelectItem value="hero_split">Split Hero</SelectItem>
              <SelectItem value="hero_center">Center Hero</SelectItem>
              <SelectItem value="hero_full_image">Full Background Hero</SelectItem>
              <SelectItem value="hero_video">Video Hero</SelectItem>
              <SelectItem value="hero_mining_orbit">Mining Orbit Hero</SelectItem>
              <SelectItem value="hero_creative_split">Creative Split Hero</SelectItem>
              <SelectItem value="hero_tactical">Tactical Hero</SelectItem>
              <SelectItem value="hero_career">Career Hero</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Hero Height</label>

        <Select
          :model-value="model.height ?? 'screen'"
          @update:model-value="update('height', $event)"
        >
          <SelectTrigger class="w-full">
            <SelectValue placeholder="Select hero height" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="large">Large</SelectItem>
              <SelectItem value="screen">Full Screen</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div class="flex items-center justify-between rounded-lg border p-3">
        <div>
          <p class="text-sm font-medium">Overlay</p>
          <p class="text-xs text-muted-foreground">
            Dark overlay on hero background
          </p>
        </div>
        <Switch
          :checked="model.overlay ?? true"
          @update:checked="update('overlay', $event)"
        />
      </div>
    </div>

    <div
      v-if="isMultiSlideAllowed"
      class="grid grid-cols-1 gap-4 md:grid-cols-3"
    >
      <div class="flex items-center justify-between rounded-lg border p-3">
        <div>
          <p class="text-sm font-medium">Hero Slider</p>
          <p class="text-xs text-muted-foreground">
            Enable multiple hero slides
          </p>
        </div>

        <Switch
          :checked="isSliderEnabled"
          @update:checked="handleSliderChange"
        />
      </div>

      <div class="flex items-center justify-between rounded-lg border p-3">
        <div>
          <p class="text-sm font-medium">Autoplay</p>
          <p class="text-xs text-muted-foreground">
            Automatically rotate hero slides
          </p>
        </div>

        <Switch
          :checked="model.autoplay ?? true"
          @update:checked="update('autoplay', $event)"
        />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Autoplay Speed</label>

        <Input
          type="number"
          :model-value="model.autoplay_speed ?? 5000"
          placeholder="5000"
          @update:model-value="update('autoplay_speed', Number($event))"
        />
      </div>
    </div>

    <div v-if="model.variant === 'hero_video'" class="grid gap-2">
      <label class="text-sm font-medium">Video URL</label>

      <Input
        :model-value="model.video_url ?? ''"
        placeholder="https://example.com/hero-video.mp4"
        @update:model-value="update('video_url', $event)"
      />
    </div>

    <div v-if="model.variant === 'hero_mining_orbit'" class="grid gap-2">
      <label class="text-sm font-medium">Orbit Labels</label>

      <Input
        :model-value="(model.orbit_labels ?? []).join(', ')"
        placeholder="Ni, Fe, MgO, SiO2"
        @update:model-value="updateOrbitLabels(String($event))"
      />
    </div>

    <div class="rounded-2xl border bg-muted/30 p-4">
      <div class="mb-4 flex items-center justify-between">
        <div>
          <h4 class="font-semibold">
            {{ sectionLabel }}
          </h4>

          <p class="text-xs text-muted-foreground">
            {{ sectionDescription }}
          </p>
        </div>

        <Button
          v-if="isMultiSlideAllowed"
          type="button"
          variant="outline"
          size="sm"
          :disabled="!canAddSlide"
          @click="addSlide"
        >
          + Add Slide
        </Button>
      </div>

      <div
        v-for="(slide, index) in slides()"
        :key="index"
        class="mb-4 grid gap-4 rounded-xl border bg-background p-4"
      >
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-semibold">
              Slide {{ index + 1 }}
            </p>

            <p class="text-xs text-muted-foreground">
              Hero content and media
            </p>
          </div>

          <Button
            v-if="slides().length > 1"
            type="button"
            variant="ghost"
            size="sm"
            class="text-destructive"
            @click="removeSlide(index)"
          >
            Remove
          </Button>
        </div>

        <div class="grid gap-2">
          <label class="text-sm font-medium">Eyebrow</label>

          <Input
            :model-value="slide.eyebrow ?? ''"
            placeholder="Example: Digital Mining Ecosystem"
            @update:model-value="updateSlide(index, 'eyebrow', String($event))"
          />
        </div>

        <div class="grid gap-2">
          <label class="text-sm font-medium">Title</label>

          <Input
            :model-value="slide.title ?? ''"
            placeholder="Hero title"
            @update:model-value="updateSlide(index, 'title', String($event))"
          />
        </div>

        <div class="grid gap-2">
          <label class="text-sm font-medium">Subtitle</label>

          <Textarea
            :model-value="slide.subtitle ?? ''"
            rows="3"
            placeholder="Hero subtitle or description"
            @update:model-value="updateSlide(index, 'subtitle', String($event))"
          />
        </div>

        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div class="grid gap-2">
            <label class="text-sm font-medium">Primary Button Text</label>

            <Input
              :model-value="slide.primary_button_text ?? ''"
              placeholder="Get Started"
              @update:model-value="updateSlide(index, 'primary_button_text', String($event))"
            />
          </div>

          <div class="grid gap-2">
            <label class="text-sm font-medium">Primary Button URL</label>

            <Input
              :model-value="slide.primary_button_url ?? ''"
              placeholder="/contact"
              @update:model-value="updateSlide(index, 'primary_button_url', String($event))"
            />
          </div>

          <div class="grid gap-2">
            <label class="text-sm font-medium">Secondary Button Text</label>

            <Input
              :model-value="slide.secondary_button_text ?? ''"
              placeholder="Learn More"
              @update:model-value="updateSlide(index, 'secondary_button_text', String($event))"
            />
          </div>

          <div class="grid gap-2">
            <label class="text-sm font-medium">Secondary Button URL</label>

            <Input
              :model-value="slide.secondary_button_url ?? ''"
              placeholder="/company/about"
              @update:model-value="updateSlide(index, 'secondary_button_url', String($event))"
            />
          </div>
        </div>

         <div v-if="showImageUpload" class="grid gap-2">
          <label class="text-sm font-medium">Slide Image</label>

          <input
            type="file"
            accept="image/*"
            class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            @change="uploadSlideImage(index, $event)"
          />

          <Input
            :model-value="slide.image ?? ''"
            placeholder="Uploaded image URL"
            readonly
          />
        </div>
        <div v-if="slide.image" class="rounded-xl border bg-muted/30 p-3">
          <div class="flex items-center gap-4">
            <img
              :src="slide.image"
              :alt="slide.title || 'Hero image'"
              class="h-24 w-40 shrink-0 rounded-lg border object-cover"
            />

            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-semibold">
                {{ slide.title || `Slide ${index + 1}` }}
              </p>

              <p class="mt-1 line-clamp-2 text-xs text-muted-foreground">
                {{ slide.subtitle || "No description available." }}
              </p>

              <div class="mt-2 flex items-center gap-2">
                <span class="rounded-full border bg-background px-2 py-1 text-[10px] text-muted-foreground">
                  Image Ready
                </span>

                <span class="rounded-full border bg-background px-2 py-1 text-[10px] text-muted-foreground">
                  Hero Slide
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <HeroPreviewRenderer
      :variant="model.variant"
      :data="model"
    />
  </div>
</template>
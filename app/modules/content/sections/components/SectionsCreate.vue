<script setup lang="ts">
import { ref, computed, onMounted, watch, nextTick, onBeforeUnmount } from "vue"
import { useRoute, useRouter } from "vue-router"
import Editor from "@tinymce/tinymce-vue"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import SelectLookup from "@/components/AsyncLookupSelect.vue"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

import { useApi } from "@/composables/useApi"
import { useNotify } from "@/composables/useNotify"


import HeroBuilder from "@/components/builders/hero/HeroBuilder.vue"

import CardsBuilder from "@/components/builders/cards/CardsBuilder.vue"

import ValuesBuilder from "@/components/builders/values/ValuesBuilder.vue"

import QuoteBuilder from "@/components/builders/quote/QuoteBuilder.vue"

import CtaBuilder from "@/components/builders/cta/CtaBuilder.vue"

import ContentSplitBuilder from "@/components/builders/content/ContentLayoutBuilder.vue"

import StructuredContentBuilder from "@/components/builders/structured/StructuredContentBuilder.vue"

import LandingFeatureBuilder from "@/components/builders/landing/LandingFeatureBuilder.vue"

import ProjectsBuilder from "@/components/builders/projects/ProjectsBuilder.vue"

import BannerBuilder from "@/components/builders/banner/BannerBuilder.vue"

import FaqBuilder from "@/components/builders/faq/FaqBuilder.vue"

import TeamBuilder from "@/components/builders/team/TeamBuilder.vue"

import TimelineBuilder from "@/components/builders/timeline/TimelineBuilder.vue"

import ContactBuilder from "@/components/builders/contact/ContactBuilder.vue"

import FooterBuilder from "@/components/builders/footer/FooterBuilder.vue"


const props = defineProps<{
  mode?: "create" | "edit"
}>()

const router = useRouter()
const route = useRoute()
const { request } = useApi()
const notify = useNotify()
const config = useRuntimeConfig()

const sectionData = ref<Record<string, any>>({})
const useLayoutBuilder = ref(true)

const sectionId = computed(() => route.params.id as string | undefined)
const isEdit = computed(() => props.mode === "edit")

const loading = ref(false)
const errors = ref<Record<string, any>>({})

const sectionImage = ref<File | null>(null)
const imagePreview = ref<string | null>(null)
const imageInputRef = ref<HTMLInputElement | null>(null)

const form = ref({
  page: null as number | null,
  section_type: "hero",
  title: "",
  subtitle: "",
  content: "",
  image_position: "top",
  data: `{
  "items": []
}`,
  sort_order: 0,
  is_active: true,
})


const currentBuilder = computed(() => {
  switch (form.value.section_type) {
    case "hero":
      return HeroBuilder
    case "landing_feature":
      return LandingFeatureBuilder
    case "split_content":
      return ContentSplitBuilder
    case "project_feature":
      return ProjectsBuilder
    case "structured_content":
      return StructuredContentBuilder
    case "cards":
      return CardsBuilder
    case "values":
      return ValuesBuilder
    case "quote":
      return QuoteBuilder
    case "cta":
      return CtaBuilder
    case "banner":
      return BannerBuilder
    case "faq":
      return FaqBuilder
    case "team":
      return TeamBuilder
    case "timeline":
      return TimelineBuilder
    case "contact":
      return ContactBuilder
    case "footer":
      return FooterBuilder

    default:
      return null
  }
})

type SectionConfig = {
  builder: boolean
  fields: string[]
  image: boolean
}

const sectionConfig: Record<string, SectionConfig> = {
  hero: { builder: true, fields: ["title", "subtitle"], image: false },
  landing_feature: { builder: true, fields: ["title", "subtitle"], image: false },
  project_feature: { builder: true, fields: ["title", "subtitle"], image: false },
  banner: { builder: true, fields: ["title", "subtitle"], image: false },
  faq: { builder: true, fields: ["title", "subtitle"], image: false },
  content: { builder: false, fields: ["title", "subtitle", "content"], image: true },

  split_content: { builder: true, fields: ["title", "subtitle"], image: false },
  structured_content: { builder: true, fields: ["title", "subtitle"], image: false },
  cards: { builder: true, fields: ["title", "subtitle"], image: false },
  values: { builder: true, fields: ["title", "subtitle"], image: false },
  quote: { builder: true, fields: [], image: false },
  gallery: { builder: true, fields: ["title"], image: false },
  timeline: { builder: true, fields: ["title", "subtitle"], image: false },
  cta: { builder: true, fields: ["title", "subtitle"], image: false },
  team: { builder: true, fields: ["title", "subtitle"], image: false },
  contact: { builder: true, fields: ["title", "subtitle"], image: false },
  footer: { builder: true, fields: ["title", "subtitle"], image: false },

  image: { builder: false, fields: ["title", "subtitle", "content"], image: true },
}

const currentConfig = computed<SectionConfig>(() => {
  return (
    sectionConfig[form.value.section_type] ?? {
      builder: false,
      fields: ["title", "subtitle", "content"],
      image: true,
    }
  )
})

const hasBuilder = computed(() => {
  return currentConfig.value.builder && !!currentBuilder.value
})

const showRawFields = computed(() => {
  return true
})

const showTitle = computed(() => {
  return showRawFields.value && currentConfig.value.fields.includes("title")
})

const showSubtitle = computed(() => {
  return showRawFields.value && currentConfig.value.fields.includes("subtitle")
})

const showContent = computed(() => {
  // structured content selalu pakai editor
  if (form.value.section_type === "structured_content") {
    return false
  }

  // rich content biasa
  if (form.value.section_type === "content") {
    return true
  }

  return (
    currentConfig.value.fields.includes("content") &&
    !useLayoutBuilder.value
  )
})

function syncBuilderToMainFields() {
  if (!useLayoutBuilder.value) return

  // Hero
  if (form.value.section_type === "hero") {
    sectionData.value.eyebrow =
      sectionData.value.eyebrow ?? ""
  }

  // Split Content
  if (form.value.section_type === "split_content") {
    form.value.content = ""
  }

}

function onImageChange(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0] ?? null
  if (!file) return

  sectionImage.value = file
  imagePreview.value = URL.createObjectURL(file)
}

function removeImage() {
  sectionImage.value = null
  imagePreview.value = null

  if (imageInputRef.value) {
    imageInputRef.value.value = ""
  }
}

onMounted(async () => {
  if (!isEdit.value || !sectionId.value) return

  loading.value = true

  try {
    const data: any = await request(`/api/landing/sections/${sectionId.value}/`, {
      method: "GET",
    })

    form.value = {
      page: data.page ?? null,
      section_type: data.section_type ?? "hero",
      title: data.title ?? "",
      subtitle: data.subtitle ?? "",
      content: data.content ?? "",
      image_position: data.image_position ?? "top",
      data: JSON.stringify(data.data ?? {}, null, 2),
      sort_order: data.sort_order ?? 0,
      is_active: data.is_active ?? true,
    }

    sectionData.value = {
      ...(data.data ?? {}),
      title: data.data?.title ?? data.title ?? "",
      subtitle: data.data?.subtitle ?? data.subtitle ?? "",
      content: data.data?.content ?? data.content ?? "",
    }

    imagePreview.value = data.image_url ?? null
  } catch (e: any) {
    notify.error(e?.data?.detail || e?.message || "Failed to load section")
  } finally {
    loading.value = false
  }
})

async function submit() {
  loading.value = true
  errors.value = {}

  try {
    syncBuilderToMainFields()

    const fd = new FormData()

    if (form.value.page != null) {
      fd.append("page", String(form.value.page))
    }

    fd.append("section_type", form.value.section_type)
    fd.append("title", form.value.title)
    fd.append("subtitle", form.value.subtitle)
    fd.append("content", form.value.content)
    fd.append("image_position", form.value.image_position)
    fd.append("data", JSON.stringify(sectionData.value ?? {}))
    fd.append("sort_order", String(form.value.sort_order))
    fd.append("is_active", String(form.value.is_active))

    if (sectionImage.value) {
      fd.append("image", sectionImage.value)
    }

    if (isEdit.value && sectionId.value) {
      await request(`/api/landing/sections/${sectionId.value}/`, {
        method: "PATCH",
        body: fd,
      })

      notify.success("Section updated successfully")
    } else {
      await request("/api/landing/sections/", {
        method: "POST",
        body: fd,
      })

      notify.success("Section created successfully")
    }

    router.push("/content/sections")
  } catch (e: any) {
    errors.value = e?.data ?? {}
    notify.error(e?.data?.detail || e?.message || "Failed to save section")
  } finally {
    loading.value = false
  }
}

async function handleTinyMceImageUpload(blobInfo: any) {
  const token = useCookie("access").value

  const fd = new FormData()
  fd.append("file", blobInfo.blob(), blobInfo.filename())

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
  return data.location
}

const showImageField = computed(() => {
  return currentConfig.value.image === true
})

const colorMode = useColorMode()

const editorReady = ref(true)
const editorKey = ref(0)

function removeTinyMceInstance() {
  const tinymce = (window as any).tinymce
  const editor = tinymce?.get("section-content-editor")

  if (editor) {
    tinymce.remove(editor)
  }
}

async function reloadTinyMce() {
  if (!showContent.value) return

  removeTinyMceInstance()

  editorReady.value = false
  editorKey.value++

  await nextTick()

  setTimeout(() => {
    editorReady.value = true
  }, 250)
}

watch(
  () => colorMode.value,
  () => {
    reloadTinyMce()
  }
)

onBeforeUnmount(() => {
  removeTinyMceInstance()
})

const tinyInit = computed(() => ({
  license_key: "gpl",
  height: 560,
  skin: colorMode.value === "dark" ? "oxide-dark" : "oxide",
  content_css: colorMode.value === "dark" ? "dark" : "default",
  menubar: true,
  branding: false,
  promotion: false,
  plugins: [
    "advlist", "autolink", "lists", "link", "image", "charmap",
    "preview", "anchor", "searchreplace", "visualblocks", "code",
    "fullscreen", "insertdatetime", "media", "table", "help", "wordcount",
  ],
  toolbar:
    "undo redo | blocks | bold italic underline forecolor | " +
    "alignleft aligncenter alignright alignjustify | " +
    "bullist numlist outdent indent | link image media table | " +
    "removeformat preview code fullscreen",
  automatic_uploads: true,
  file_picker_types: "image",
  images_upload_handler: handleTinyMceImageUpload,
  image_title: true,
  image_advtab: true,
  object_resizing: true,
}))
</script>

<template>
  <div class="mx-auto flex w-full max-w-8xl flex-col gap-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold tracking-tight">
          {{ isEdit ? "Edit Page Section" : "Create Page Section" }}
        </h1>
        <p class="text-sm text-muted-foreground">
          Manage hero, content, cards, gallery, CTA, and landing page sections.
        </p>
      </div>

      <div class="flex items-center gap-2">
        <Button variant="outline" @click="router.push('/content/sections')">
          Cancel
        </Button>

        <Button :disabled="loading || !form.page || !form.section_type" @click="submit">
          {{ loading ? "Saving..." : isEdit ? "Update Section" : "Save Section" }}
        </Button>
      </div>
    </div>

    <div class="grid grid-cols-12 gap-6">
      <div class="col-span-12 lg:col-span-9">
        <div class="rounded-2xl border bg-background p-6 shadow-sm">
          <div class="grid gap-6">
            <div v-if="hasBuilder" class="flex items-center justify-between rounded-2xl border bg-muted/30 p-4">
              <div>
                <p class="font-semibold">Layout Builder</p>
                <p class="text-xs text-muted-foreground">
                  Use visual builder for this section. Disable to edit raw fields.
                </p>
              </div>

              <input v-model="useLayoutBuilder" type="checkbox" class="h-4 w-4" />
            </div>

            <div v-if="showRawFields" class="grid gap-6">
              <div v-if="showTitle" class="grid gap-2">
                <label class="text-sm font-medium">Title</label>
                <Input v-model="form.title" placeholder="Section title" />
              </div>

              <div v-if="showSubtitle" class="grid gap-2">
                <label class="text-sm font-medium">Subtitle</label>
                <Textarea v-model="form.subtitle" rows="3" placeholder="Section subtitle" />
              </div>

              <div v-if="showContent" class="grid gap-2">
                <label class="text-sm font-medium">Content</label>
                <Editor
                  v-if="showContent && editorReady"
                  id="section-content-editor"
                  :key="`tiny-${editorKey}-${colorMode.value}`"
                  v-model="form.content"
                  :tinymceScriptSrc="'/tinymce/tinymce.min.js'"
                  :init="tinyInit"
                />
              </div>
            </div>

            <div v-if="hasBuilder && useLayoutBuilder" class="grid gap-2">
              <component :is="currentBuilder" v-model="sectionData" />
            </div>

            <!-- <div v-if="!hasBuilder" class="grid gap-2">
              <label class="text-sm font-medium">JSON Data</label>
              <Textarea v-model="form.data" rows="10" class="font-mono text-sm" placeholder="{ }" />
              <p class="text-xs text-muted-foreground">
                Optional custom data for this section type.
              </p>
            </div> -->
          </div>
        </div>
      </div>

      <div class="col-span-12 lg:col-span-3">
        <div class="flex flex-col gap-4">
          <div class="rounded-2xl border bg-background p-5 shadow-sm">
            <div class="grid gap-4">
              <h3 class="font-semibold">Section Settings</h3>

              <div class="grid gap-2">
                <label class="text-sm font-medium">Page</label>
                <SelectLookup v-model="form.page" label="Page" endpoint="/api/landing/pages/" label-key="title"
                  value-key="id" placeholder="Select page" />
              </div>

              <div class="grid gap-2">
                <label class="text-sm font-medium">Section Type</label>

                <Select v-model="form.section_type">
                  <SelectTrigger class="w-full">
                    <SelectValue placeholder="Select section type" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="hero">Hero</SelectItem>
                      <SelectItem value="landing_feature">Landing Feature</SelectItem>
                      <SelectItem value="content">Content / Rich Text</SelectItem>
                      <SelectItem value="structured_content">Structured Content</SelectItem>
                      <SelectItem value="split_content">Split Content</SelectItem>
                      <SelectItem value="cards">Cards Feature</SelectItem>
                      <SelectItem value="values">Values Feature</SelectItem>
                      <SelectItem value="quote">Quote Feature</SelectItem>
                      <SelectItem value="cta">CTA Feature</SelectItem>
                      <SelectItem value="faq">FAQ Feature</SelectItem>
                      <SelectItem value="timeline">Timeline Feature</SelectItem>
                      <SelectItem value="project_feature">Projects Feature</SelectItem>
                      <SelectItem value="banner">Banner Feature</SelectItem>
                      <SelectItem value="team">Team Feature</SelectItem>
                      <SelectItem value="contact">Contact Feature</SelectItem>
                      <SelectItem value="footer">Footer Feature</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
            </div>

              <div class="grid gap-2">
                <label class="text-sm font-medium">Image Position</label>

                <Select v-model="form.image_position">
                  <SelectTrigger class="w-full">
                    <SelectValue placeholder="Select image position" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="top">Top</SelectItem>
                      <SelectItem value="bottom">Bottom</SelectItem>
                      <SelectItem value="left">Left</SelectItem>
                      <SelectItem value="right">Right</SelectItem>
                      <SelectItem value="background">Background</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <div class="grid gap-2">
                <label class="text-sm font-medium">Sort Order</label>
                <Input v-model="form.sort_order" type="number" />
              </div>

              <div class="flex items-center justify-between rounded-xl border p-3">
                <div>
                  <p class="text-sm font-medium">Active</p>
                  <p class="text-xs text-muted-foreground">
                    Show this section on public page.
                  </p>
                </div>

                <input v-model="form.is_active" type="checkbox" class="h-4 w-4" />
              </div>
            </div>
          </div>

          <Accordion v-if="showImageField" type="single" collapsible
            class="rounded-2xl border bg-background px-5 shadow-sm">
            <AccordionItem value="section-image" class="border-0">
              <AccordionTrigger class="py-5 font-semibold hover:no-underline">
                Section Image
              </AccordionTrigger>

              <AccordionContent class="pb-5">
                <div class="grid gap-4">
                  <Button v-if="imagePreview" type="button" variant="ghost" size="sm"
                    class="justify-self-end text-destructive" @click="removeImage">
                    Remove
                  </Button>

                  <div v-if="imagePreview" class="overflow-hidden rounded-xl border bg-muted">
                    <img :src="imagePreview" class="aspect-video w-full object-cover" />
                  </div>

                  <div v-else
                    class="flex aspect-video items-center justify-center rounded-xl border border-dashed bg-muted/30 text-sm text-muted-foreground">
                    No section image selected
                  </div>

                  <input ref="imageInputRef" type="file" accept="image/*"
                    class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    @change="onImageChange" />
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* .dark .tox-tinymce {
  border-color: hsl(var(--border)) !important;
}

.dark .tox .tox-toolbar,
.dark .tox .tox-toolbar__primary,
.dark .tox .tox-menubar,
.dark .tox .tox-statusbar,
.dark .tox .tox-edit-area__iframe {
  background: #1f2937 !important;
}

.dark .tox .tox-mbtn,
.dark .tox .tox-tbtn,
.dark .tox .tox-statusbar,
.dark .tox .tox-statusbar__path-item,
.dark .tox .tox-statusbar__wordcount,
.dark .tox .tox-menubar,
.dark .tox .tox-mbtn__select-label,
.dark .tox .tox-tbtn svg {
  color: #f8fafc !important;
  fill: #f8fafc !important;
}

.dark .tox .tox-tbtn:hover,
.dark .tox .tox-mbtn:hover {
  background: #334155 !important;
}

.dark .tox .tox-edit-area iframe {
  background: #1f2937 !important;
} */
</style>
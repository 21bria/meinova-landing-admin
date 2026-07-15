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

import type {
  ThemeTemplate,
  SiteTheme,
} from "@/types/theme"

const emit = defineEmits<{
  (e: "saved"): void
}>()

const props = defineProps<{
  initialData?: SiteTheme | null
}>()

const {
  getThemeTemplates,
  createSiteTheme,
  updateSiteTheme,
} = useThemeApi()

const loading = ref(false)
const templates = ref<ThemeTemplate[]>([])

const logoFile = ref<File | null>(null)
const whiteLogoFile = ref<File | null>(null)
const faviconFile = ref<File | null>(null)

const form = reactive({
  id: null as number | null,

  theme_template: null as number | null,

  logo_url: "",
  white_logo_url: "",
  favicon_url: "",

  primary_color: "",
  secondary_color: "",
  accent_color: "",
  background_color: "",
  surface_color: "",
  text_color: "",
  muted_text_color: "",

  font_family: "",
  border_radius: "",

  button_style: "",
  card_style: "",

  custom_css: "",
  is_active: true,
})

const selectedTemplate = computed(() =>
  templates.value.find((item) => item.id === form.theme_template) ?? null
)

const resolvedTheme = computed(() => {
  const template = selectedTemplate.value

  return {
    primary_color: form.primary_color || template?.primary_color || "#F59E0B",
    secondary_color: form.secondary_color || template?.secondary_color || "#111827",
    accent_color: form.accent_color || template?.accent_color || "#FACC15",

    background_color: form.background_color || template?.background_color || "#FFFFFF",
    surface_color: form.surface_color || template?.surface_color || "#F9FAFB",
    text_color: form.text_color || template?.text_color || "#111827",
    muted_text_color: form.muted_text_color || template?.muted_text_color || "#6B7280",

    font_family: form.font_family || template?.font_family || "Inter",
    border_radius: form.border_radius || template?.border_radius || "1rem",

    button_style: form.button_style || template?.button_style || "rounded",
    card_style: form.card_style || template?.card_style || "soft",
  }
})

onMounted(async () => {
  templates.value = await getThemeTemplates()
})

watch(
  () => props.initialData,
  (value) => {
    if (!value) return

    form.id = value.id ?? null
    form.theme_template = value.theme_template ?? null

    form.logo_url = value.logo_url ?? ""
    form.white_logo_url = value.white_logo_url ?? ""
    form.favicon_url = value.favicon_url ?? ""

    form.primary_color = value.primary_color ?? ""
    form.secondary_color = value.secondary_color ?? ""
    form.accent_color = value.accent_color ?? ""
    form.background_color = value.background_color ?? ""
    form.surface_color = value.surface_color ?? ""
    form.text_color = value.text_color ?? ""
    form.muted_text_color = value.muted_text_color ?? ""

    form.font_family = value.font_family ?? ""
    form.border_radius = value.border_radius ?? ""

    form.button_style = value.button_style ?? ""
    form.card_style = value.card_style ?? ""

    form.custom_css = value.custom_css ?? ""
    form.is_active = value.is_active ?? true
  },
  { immediate: true }
)

function handleFile(key: "logo" | "white_logo" | "favicon", event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0] ?? null

  if (key === "logo") logoFile.value = file
  if (key === "white_logo") whiteLogoFile.value = file
  if (key === "favicon") faviconFile.value = file
}

function appendIfValue(fd: FormData, key: string, value: any) {
  if (value !== null && value !== undefined && value !== "") {
    fd.append(key, String(value))
  }
}

function toFormData() {
  const fd = new FormData()

  if (form.theme_template) {
    fd.append("theme_template", String(form.theme_template))
  }

  appendIfValue(fd, "primary_color", form.primary_color)
  appendIfValue(fd, "secondary_color", form.secondary_color)
  appendIfValue(fd, "accent_color", form.accent_color)
  appendIfValue(fd, "background_color", form.background_color)
  appendIfValue(fd, "surface_color", form.surface_color)
  appendIfValue(fd, "text_color", form.text_color)
  appendIfValue(fd, "muted_text_color", form.muted_text_color)

  appendIfValue(fd, "font_family", form.font_family)
  appendIfValue(fd, "border_radius", form.border_radius)

  appendIfValue(fd, "button_style", form.button_style)
  appendIfValue(fd, "card_style", form.card_style)

  fd.append("custom_css", form.custom_css ?? "")
  fd.append("is_active", String(form.is_active))

  if (logoFile.value) fd.append("logo", logoFile.value)
  if (whiteLogoFile.value) fd.append("white_logo", whiteLogoFile.value)
  if (faviconFile.value) fd.append("favicon", faviconFile.value)

  return fd
}

async function submit() {
  loading.value = true

  try {
    const fd = toFormData()

    if (form.id) {
      await updateSiteTheme(form.id, fd)
    } else {
      await createSiteTheme(fd)
    }

    emit("saved")
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <form class="grid gap-5 rounded-2xl border p-5" @submit.prevent="submit">
    <div>
      <h3 class="font-semibold">
        Site Theme
      </h3>

      <p class="text-xs text-muted-foreground">
        Select a theme template, upload brand assets, and override colors for this tenant.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div class="grid gap-2">
        <label class="text-sm font-medium">Theme Template</label>

        <Select
          :model-value="form.theme_template ? String(form.theme_template) : ''"
          @update:model-value="form.theme_template = Number($event)"
        >
          <SelectTrigger class="w-full">
            <SelectValue placeholder="Select theme template" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectItem
                v-for="item in templates"
                :key="item.id"
                :value="String(item.id)"
              >
                {{ item.name }}
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div class="flex items-center justify-between rounded-lg border p-3">
        <div>
          <p class="text-sm font-medium">Active Theme</p>
          <p class="text-xs text-muted-foreground">
            Use this theme for the current tenant website.
          </p>
        </div>

        <Switch
          :checked="form.is_active"
          @update:checked="form.is_active = $event"
        />
      </div>
    </div>

    <div class="rounded-xl border p-4">
      <h4 class="font-semibold">Brand Assets</h4>

      <div class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div class="grid gap-2">
          <label class="text-sm font-medium">Logo</label>

          <Input
            type="file"
            accept="image/*"
            @change="handleFile('logo', $event)"
          />

          <img
            v-if="form.logo_url"
            :src="form.logo_url"
            class="h-16 w-32 rounded-lg border object-contain p-2"
          />
        </div>

        <div class="grid gap-2">
          <label class="text-sm font-medium">White Logo</label>

          <Input
            type="file"
            accept="image/*"
            @change="handleFile('white_logo', $event)"
          />

          <div
            v-if="form.white_logo_url"
            class="rounded-lg border bg-zinc-950 p-2"
          >
            <img
              :src="form.white_logo_url"
              class="h-16 w-32 object-contain"
            />
          </div>
        </div>

        <div class="grid gap-2">
          <label class="text-sm font-medium">Favicon</label>

          <Input
            type="file"
            accept="image/*"
            @change="handleFile('favicon', $event)"
          />

          <img
            v-if="form.favicon_url"
            :src="form.favicon_url"
            class="h-12 w-12 rounded-lg border object-contain p-1"
          />
        </div>
      </div>
    </div>

    <div class="rounded-xl border p-4">
      <h4 class="font-semibold">Color Overrides</h4>

      <p class="mt-1 text-xs text-muted-foreground">
        Leave empty to use colors from selected template.
      </p>

      <div class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div class="grid gap-2">
          <label class="text-sm font-medium">Primary</label>
          <Input v-model="form.primary_color" placeholder="#F59E0B" />
        </div>

        <div class="grid gap-2">
          <label class="text-sm font-medium">Secondary</label>
          <Input v-model="form.secondary_color" placeholder="#111827" />
        </div>

        <div class="grid gap-2">
          <label class="text-sm font-medium">Accent</label>
          <Input v-model="form.accent_color" placeholder="#FACC15" />
        </div>

        <div class="grid gap-2">
          <label class="text-sm font-medium">Background</label>
          <Input v-model="form.background_color" placeholder="#FFFFFF" />
        </div>

        <div class="grid gap-2">
          <label class="text-sm font-medium">Surface</label>
          <Input v-model="form.surface_color" placeholder="#F9FAFB" />
        </div>

        <div class="grid gap-2">
          <label class="text-sm font-medium">Text</label>
          <Input v-model="form.text_color" placeholder="#111827" />
        </div>

        <div class="grid gap-2">
          <label class="text-sm font-medium">Muted Text</label>
          <Input v-model="form.muted_text_color" placeholder="#6B7280" />
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div class="grid gap-2">
        <label class="text-sm font-medium">Font Family Override</label>
        <Input v-model="form.font_family" placeholder="Inter" />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Border Radius Override</label>
        <Input v-model="form.border_radius" placeholder="1rem" />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Button Style Override</label>

        <Select
          :model-value="form.button_style"
          @update:model-value="form.button_style = $event as string"
        >
          <SelectTrigger class="w-full">
            <SelectValue placeholder="Use template default" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectItem value="rounded">Rounded</SelectItem>
              <SelectItem value="pill">Pill</SelectItem>
              <SelectItem value="square">Square</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Card Style Override</label>

        <Select
          :model-value="form.card_style"
          @update:model-value="form.card_style = $event as string"
        >
          <SelectTrigger class="w-full">
            <SelectValue placeholder="Use template default" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectItem value="soft">Soft</SelectItem>
              <SelectItem value="bordered">Bordered</SelectItem>
              <SelectItem value="glass">Glass</SelectItem>
              <SelectItem value="shadow">Shadow</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>

    <div class="grid gap-2">
      <label class="text-sm font-medium">Custom CSS</label>

      <Textarea
        v-model="form.custom_css"
        rows="5"
        placeholder="/* Optional custom CSS */"
      />
    </div>

    <div
      class="rounded-2xl border p-5"
      :style="{
        backgroundColor: resolvedTheme.background_color,
        color: resolvedTheme.text_color,
        fontFamily: resolvedTheme.font_family,
        borderRadius: resolvedTheme.border_radius,
      }"
    >
      <p
        class="text-xs font-semibold uppercase tracking-widest"
        :style="{ color: resolvedTheme.primary_color }"
      >
        Site Theme Preview
      </p>

      <h3 class="mt-2 text-2xl font-bold">
        {{ selectedTemplate?.name || "Selected Theme" }}
      </h3>

      <p
        class="mt-2 text-sm"
        :style="{ color: resolvedTheme.muted_text_color }"
      >
        This preview combines the selected template with tenant-level overrides.
      </p>

      <div class="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          class="px-4 py-2 text-sm font-medium text-white"
          :style="{
            backgroundColor: resolvedTheme.primary_color,
            borderRadius:
              resolvedTheme.button_style === 'pill'
                ? '999px'
                : resolvedTheme.button_style === 'square'
                  ? '0px'
                  : resolvedTheme.border_radius,
          }"
        >
          Primary Action
        </button>

        <button
          type="button"
          class="border px-4 py-2 text-sm font-medium"
          :style="{
            borderColor: resolvedTheme.primary_color,
            color: resolvedTheme.primary_color,
            borderRadius:
              resolvedTheme.button_style === 'pill'
                ? '999px'
                : resolvedTheme.button_style === 'square'
                  ? '0px'
                  : resolvedTheme.border_radius,
          }"
        >
          Secondary Action
        </button>
      </div>

      <div
        class="mt-5 rounded-xl border p-4"
        :style="{
          backgroundColor: resolvedTheme.surface_color,
          borderColor: resolvedTheme.secondary_color,
          borderRadius: resolvedTheme.border_radius,
        }"
      >
        <p class="font-semibold">
          Tenant Card Preview
        </p>

        <p
          class="mt-1 text-sm"
          :style="{ color: resolvedTheme.muted_text_color }"
        >
          Cards, buttons, and sections will inherit this site theme.
        </p>
      </div>
    </div>

    <div class="flex justify-end">
      <Button type="submit" :disabled="loading">
        {{ loading ? "Saving..." : "Save Site Theme" }}
      </Button>
    </div>
  </form>
</template>
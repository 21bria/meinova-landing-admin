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

const emit = defineEmits<{
  (e: "saved"): void
}>()

const props = defineProps<{
  initialData?: Record<string, any> | null
}>()

const {
  createThemeTemplate,
  updateThemeTemplate,
} = useThemeApi()

const loading = ref(false)
const previewImageFile = ref<File | null>(null)

const form = reactive({
  id: null as number | null,

  name: "",
  code: "",
  description: "",

  header_style: "transparent",
  header_background: "transparent",
  header_text_color: "#FFFFFF",
  header_active_color: "#F59E0B",
  header_blur: true,

  primary_color: "#F59E0B",
  secondary_color: "#111827",
  accent_color: "#FACC15",

  background_color: "#FFFFFF",
  surface_color: "#F9FAFB",
  text_color: "#111827",
  muted_text_color: "#6B7280",

  font_family: "Inter",
  border_radius: "1rem",

  button_style: "rounded",
  card_style: "soft",

  footer_style: "dark",
  footer_background: "#000000",
  footer_text_color: "#FFFFFF",
  footer_muted_color: "#A1A1AA",
  footer_border_color: "#27272A",

  is_active: true,
  sort_order: 0,

  preview_image_url: "",
})

watch(
  () => props.initialData,
  (value) => {
    if (!value) return

    form.id = value.id ?? null
    form.name = value.name ?? ""
    form.code = value.code ?? ""
    form.description = value.description ?? ""

    form.header_style = value.header_style ?? "transparent"
    form.header_background = value.header_background ?? "transparent"
    form.header_text_color = value.header_text_color ?? "#FFFFFF"
    form.header_active_color = value.header_active_color ?? "#F59E0B"
    form.header_blur = value.header_blur ?? true

    form.primary_color = value.primary_color ?? "#F59E0B"
    form.secondary_color = value.secondary_color ?? "#111827"
    form.accent_color = value.accent_color ?? "#FACC15"

    form.background_color = value.background_color ?? "#FFFFFF"
    form.surface_color = value.surface_color ?? "#F9FAFB"
    form.text_color = value.text_color ?? "#111827"
    form.muted_text_color = value.muted_text_color ?? "#6B7280"

    form.font_family = value.font_family ?? "Inter"
    form.border_radius = value.border_radius ?? "1rem"

    form.button_style = value.button_style ?? "rounded"
    form.card_style = value.card_style ?? "soft"

    form.footer_style = value.footer_style ?? "dark"
    form.footer_background = value.footer_background ?? "#000000"
    form.footer_text_color = value.footer_text_color ?? "#FFFFFF"
    form.footer_muted_color = value.footer_muted_color ?? "#A1A1AA"
    form.footer_border_color = value.footer_border_color ?? "#27272A"

    form.is_active = value.is_active ?? true
    form.sort_order = value.sort_order ?? 0

    form.preview_image_url = value.preview_image_url ?? ""
  },
  { immediate: true }
)

function handlePreviewImage(event: Event) {
  const input = event.target as HTMLInputElement
  previewImageFile.value = input.files?.[0] ?? null
}

function toFormData() {
  const fd = new FormData()

  fd.append("name", form.name)
  fd.append("code", form.code)
  fd.append("description", form.description)

  fd.append("header_style", form.header_style)
  fd.append("header_background", form.header_background)
  fd.append("header_text_color", form.header_text_color)
  fd.append("header_active_color", form.header_active_color)
  fd.append("header_blur", String(form.header_blur))

  fd.append("primary_color", form.primary_color)
  fd.append("secondary_color", form.secondary_color)
  fd.append("accent_color", form.accent_color)

  fd.append("background_color", form.background_color)
  fd.append("surface_color", form.surface_color)
  fd.append("text_color", form.text_color)
  fd.append("muted_text_color", form.muted_text_color)

  fd.append("font_family", form.font_family)
  fd.append("border_radius", form.border_radius)

  fd.append("button_style", form.button_style)
  fd.append("card_style", form.card_style)

  fd.append("footer_style", form.footer_style)
  fd.append("footer_background", form.footer_background)
  fd.append("footer_text_color", form.footer_text_color)
  fd.append("footer_muted_color", form.footer_muted_color)
  fd.append("footer_border_color", form.footer_border_color)

  fd.append("is_active", String(form.is_active))
  fd.append("sort_order", String(form.sort_order))

  if (previewImageFile.value) {
    fd.append("preview_image", previewImageFile.value)
  }

  return fd
}

async function submit() {
  loading.value = true

  try {
    const fd = toFormData()

    if (form.id) {
      await updateThemeTemplate(form.id, fd)
    } else {
      await createThemeTemplate(fd)
    }

    emit("saved")
  } finally {
    loading.value = false
  }
}

function handleFooterStyleChange(value: string) {
  form.footer_style = value

  if (value === "light") {
    form.footer_background = "#FFFFFF"
    form.footer_text_color = "#111827"
    form.footer_muted_color = "#6B7280"
    form.footer_border_color = "#E5E7EB"
  }

  if (value === "dark") {
    form.footer_background = "#000000"
    form.footer_text_color = "#FFFFFF"
    form.footer_muted_color = "#A1A1AA"
    form.footer_border_color = "#27272A"
  }

  if (value === "gradient") {
    form.footer_background = "#020617"
    form.footer_text_color = "#FFFFFF"
    form.footer_muted_color = "#A1A1AA"
    form.footer_border_color = "#F59E0B"
  }

  if (value === "glass") {
    form.footer_background = "#111827"
    form.footer_text_color = "#FFFFFF"
    form.footer_muted_color = "#CBD5E1"
    form.footer_border_color = "#334155"
  }
}
function applyThemePreset(preset: string) {
  if (preset === "mining_dark") {
    form.name = form.name || "Mining Dark"
    form.code = form.code || "mining-dark"

    form.header_style = "transparent"
    form.header_background = "transparent"
    form.header_text_color = "#FFFFFF"
    form.header_active_color = "#F59E0B"
    form.header_blur = false

    form.primary_color = "#F59E0B"
    form.secondary_color = "#1F2937"
    form.accent_color = "#10B981"

    form.background_color = "#020617"
    form.surface_color = "#0B0F0E"
    form.text_color = "#FFFFFF"
    form.muted_text_color = "#A1A1AA"

    form.font_family = "Inter"
    form.border_radius = "1rem"

    form.button_style = "pill"
    form.card_style = "glass"

    form.footer_style = "dark"
    form.footer_background = "#000000"
    form.footer_text_color = "#FFFFFF"
    form.footer_muted_color = "#A1A1AA"
    form.footer_border_color = "#27272A"
  }

  if (preset === "corporate_blue") {
    form.name = form.name || "Corporate Blue"
    form.code = form.code || "corporate-blue"

    form.header_style = "light"
    form.header_background = "#FFFFFF"
    form.header_text_color = "#0F172A"
    form.header_active_color = "#2563EB"
    form.header_blur = true

    form.primary_color = "#2563EB"
    form.secondary_color = "#CBD5E1"
    form.accent_color = "#38BDF8"

    form.background_color = "#F8FAFC"
    form.surface_color = "#FFFFFF"
    form.text_color = "#0F172A"
    form.muted_text_color = "#64748B"

    form.font_family = "Inter"
    form.border_radius = "0.875rem"

    form.button_style = "rounded"
    form.card_style = "shadow"

    form.footer_style = "light"
    form.footer_background = "#FFFFFF"
    form.footer_text_color = "#0F172A"
    form.footer_muted_color = "#64748B"
    form.footer_border_color = "#E2E8F0"
  }

 if (preset === "meinova") {
  form.name = form.name || "Meinova Innovation"
  form.code = form.code || "meinova-innovation"
  form.description =
    form.description ||
    "A premium technology theme with electric blue, cyan, purple accent, and professional neutral gray."

  form.header_style = "glass"
  form.header_background = "#071426"
  form.header_text_color = "#ECEFF1"
  form.header_active_color = "#00BCD4"
  form.header_blur = true

  form.primary_color = "#1E88E5"
  form.secondary_color = "#263238"
  form.accent_color = "#00BCD4"

  form.background_color = "#ECEFF1"
  form.surface_color = "#FFFFFF"
  form.text_color = "#263238"
  form.muted_text_color = "#64748B"

  form.font_family = "Inter"
  form.border_radius = "1.25rem"

  form.button_style = "pill"
  form.card_style = "shadow"

  form.footer_style = "dark"
  form.footer_background = "#071426"
  form.footer_text_color = "#ECEFF1"
  form.footer_muted_color = "#A8B3C7"
  form.footer_border_color = "#263238"
}
}
</script>

<template>
  <form class="grid gap-5 rounded-2xl border p-5" @submit.prevent="submit">
    <div>
      <h3 class="font-semibold">
        Theme Template
      </h3>

      <p class="text-xs text-muted-foreground">
        Create reusable visual presets for company profile tenants.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div class="grid gap-2">
        <label class="text-sm font-medium">Theme Name</label>
        <Input v-model="form.name" placeholder="Enterprise Dark" />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Code</label>
        <Input v-model="form.code" placeholder="enterprise-dark" />
      </div>

      <div class="grid gap-2 md:col-span-2">
        <label class="text-sm font-medium">Description</label>
        <Textarea
          v-model="form.description"
          rows="3"
          placeholder="Modern dark corporate theme for enterprise websites."
        />
      </div>
    </div>
<div class="rounded-xl border p-4">
  <h4 class="font-semibold">Theme Presets</h4>

  <p class="mt-1 text-xs text-muted-foreground">
    Apply a ready-made style preset, then customize colors as needed.
  </p>

  <div class="mt-4 flex flex-wrap gap-2">
    <Button type="button" variant="outline" @click="applyThemePreset('meinova')">
      Meinova
    </Button>
    <Button type="button" variant="outline" @click="applyThemePreset('mining_dark')">
      Mining Dark
    </Button>

    <Button type="button" variant="outline" @click="applyThemePreset('corporate_blue')">
      Corporate Blue
    </Button>

  
  </div>
</div>
    <div class="rounded-xl border p-4">
        <h4 class="font-semibold">Header Theme</h4>

        <div class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-5">
            <div class="grid gap-2">
            <label class="text-sm font-medium">Header Style</label>

            <Select v-model="form.header_style">
                <SelectTrigger class="w-full">
                <SelectValue placeholder="Select header style" />
                </SelectTrigger>

                <SelectContent>
                <SelectGroup>
                    <SelectItem value="transparent">Transparent</SelectItem>
                    <SelectItem value="solid">Solid</SelectItem>
                    <SelectItem value="glass">Glass</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="light">Light</SelectItem>
                </SelectGroup>
                </SelectContent>
            </Select>
            <p>Selected header style: {{ form.header_style }}</p>
            </div>

            <div class="grid gap-2">
            <label class="text-sm font-medium">Header Background</label>
            <Input v-model="form.header_background" placeholder="transparent" />
            <p>Selected header background: {{ form.header_background }}</p>
            </div>

            <div class="grid gap-2">
            <label class="text-sm font-medium">Header Text Color</label>
            <Input v-model="form.header_text_color" type="color" />
            <Input v-model="form.header_text_color" />
            </div>

            <div class="grid gap-2">
            <label class="text-sm font-medium">Header Active Color</label>
            <Input v-model="form.header_active_color" type="color" />
            <Input v-model="form.header_active_color" />
            </div>

            <div class="flex items-center justify-between rounded-lg border p-3">
            <div>
                <p class="text-sm font-medium">Header Blur</p>
                <p class="text-xs text-muted-foreground">Enable glass blur effect</p>
            </div>

            <Switch
                :checked="form.header_blur"
                @update:checked="form.header_blur = $event"
            />
            </div>
        </div>
    </div>

    <div class="rounded-xl border p-4">
      <h4 class="font-semibold">Brand Colors</h4>

      <div class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div class="grid gap-2">
          <label class="text-sm font-medium">Primary</label>
          <Input v-model="form.primary_color" type="color" />
          <Input v-model="form.primary_color" />
        </div>

        <div class="grid gap-2">
          <label class="text-sm font-medium">Secondary</label>
          <Input v-model="form.secondary_color" type="color" />
          <Input v-model="form.secondary_color" />
        </div>

        <div class="grid gap-2">
          <label class="text-sm font-medium">Accent</label>
          <Input v-model="form.accent_color" type="color" />
          <Input v-model="form.accent_color" />
        </div>

        <div class="grid gap-2">
          <label class="text-sm font-medium">Background</label>
          <Input v-model="form.background_color" type="color" />
          <Input v-model="form.background_color" />
        </div>

        <div class="grid gap-2">
          <label class="text-sm font-medium">Surface</label>
          <Input v-model="form.surface_color" type="color" />
          <Input v-model="form.surface_color" />
        </div>

        <div class="grid gap-2">
          <label class="text-sm font-medium">Text</label>
          <Input v-model="form.text_color" type="color" />
          <Input v-model="form.text_color" />
        </div>

        <div class="grid gap-2">
          <label class="text-sm font-medium">Muted Text</label>
          <Input v-model="form.muted_text_color" type="color" />
          <Input v-model="form.muted_text_color" />
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div class="grid gap-2">
        <label class="text-sm font-medium">Font Family</label>
        <Input v-model="form.font_family" placeholder="Inter" />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Border Radius</label>
        <Input v-model="form.border_radius" placeholder="1rem" />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Button Style</label>

        <Select v-model="form.button_style">
          <SelectTrigger class="w-full">
            <SelectValue placeholder="Select button style" />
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
        <label class="text-sm font-medium">Card Style</label>

        <Select v-model="form.card_style">
          <SelectTrigger class="w-full">
            <SelectValue placeholder="Select card style" />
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

      <div class="grid gap-2">
        <label class="text-sm font-medium">Sort Order</label>
        <Input v-model="form.sort_order" type="number" />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Preview Image</label>

        <Input
          type="file"
          accept="image/*"
          @change="handlePreviewImage"
        />

        <img
          v-if="form.preview_image_url"
          :src="form.preview_image_url"
          alt="Theme preview"
          class="h-24 w-40 rounded-lg border object-cover"
        />
      </div>
    </div>

    <div class="rounded-xl border p-4">
        <h4 class="font-semibold">Footer Theme</h4>

        <div class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-5">
            <div class="grid gap-2">
            <label class="text-sm font-medium">Footer Style</label>

            <Select
                :model-value="form.footer_style"
                @update:model-value="handleFooterStyleChange($event as string)"
            >
                <SelectTrigger class="w-full">
                <SelectValue placeholder="Select footer style" />
                </SelectTrigger>

                <SelectContent>
                <SelectGroup>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="gradient">Gradient</SelectItem>
                    <SelectItem value="glass">Glass</SelectItem>
                </SelectGroup>
                </SelectContent>
            </Select>
            <p>Selected footer style: {{ form.footer_style }}</p>
            </div>

            <div class="grid gap-2">
            <label class="text-sm font-medium">Footer Background</label>
            <Input v-model="form.footer_background" type="color" />
            <Input v-model="form.footer_background" />
            </div>

            <div class="grid gap-2">
            <label class="text-sm font-medium">Footer Text Color</label>
            <Input v-model="form.footer_text_color" type="color" />
            <Input v-model="form.footer_text_color" />
            </div>

            <div class="grid gap-2">
            <label class="text-sm font-medium">Footer Muted Color</label>
            <Input v-model="form.footer_muted_color" type="color" />
            <Input v-model="form.footer_muted_color" />
            </div>

            <div class="grid gap-2">
            <label class="text-sm font-medium">Footer Border Color</label>
            <Input v-model="form.footer_border_color" type="color" />
            <Input v-model="form.footer_border_color" />
            </div>
        </div>
    </div>


    <!-- Preview -->
    <div
    class="overflow-hidden rounded-2xl border"
    :style="{
        backgroundColor: form.background_color,
        color: form.text_color,
        fontFamily: form.font_family,
        borderColor: form.secondary_color,
        borderRadius: form.border_radius,
    }"
    >
  <div
    class="relative overflow-hidden"
    :style="{
      background:
        `radial-gradient(circle at 72% 24%, ${form.primary_color}22, transparent 34%),
         linear-gradient(180deg, ${form.background_color}, ${form.background_color})`,
    }"
  >
    <div
      class="absolute inset-0 opacity-25"
      :style="{
        backgroundImage:
          `linear-gradient(${form.secondary_color}55 1px, transparent 1px),
           linear-gradient(90deg, ${form.secondary_color}55 1px, transparent 1px)`,
        backgroundSize: '64px 64px',
      }"
    />

    <!-- HEADER ONLY -->
    <div
      class="relative flex items-center justify-between border-b px-6 py-4"
      :style="{
        backgroundColor:
          form.header_style === 'transparent'
            ? 'transparent'
            : form.header_style === 'dark'
              ? '#020617'
              : form.header_style === 'light'
                ? '#FFFFFF'
                : form.header_background,
        color:
          form.header_style === 'light'
            ? '#111827'
            : form.header_text_color,
        borderColor: form.secondary_color,
        backdropFilter:
          form.header_style === 'glass' && form.header_blur
            ? 'blur(16px)'
            : 'none',
      }"
    >
      <div class="font-bold tracking-[0.2em]">
        MEINOVA
      </div>

      <div class="flex gap-5 text-sm">
        <span>Home</span>
        <span :style="{ color: form.header_active_color }">About</span>
        <span>Solutions</span>
        <span>Contact</span>
      </div>
    </div>

    <!-- HERO / BODY -->
    <div class="relative grid gap-8 px-6 py-12 md:grid-cols-2">
      <div>
        <p
          class="text-xs font-semibold uppercase tracking-widest"
          :style="{ color: form.primary_color }"
        >
          Live Preview
        </p>

        <h2 class="mt-3 max-w-xl text-4xl font-bold leading-tight">
          {{ form.name || "Meinova Theme" }}
        </h2>

        <p
          class="mt-4 max-w-lg text-sm leading-6"
          :style="{ color: form.muted_text_color }"
        >
          {{ form.description || "Innovation beyond limits with a modern, scalable, and professional digital identity." }}
        </p>

        <div class="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            class="px-4 py-2 text-sm font-medium text-white"
            :style="{
              backgroundColor: form.primary_color,
              borderRadius:
                form.button_style === 'pill'
                  ? '999px'
                  : form.button_style === 'square'
                    ? '0px'
                    : form.border_radius,
            }"
          >
            Primary Button
          </button>

          <button
            type="button"
            class="border px-4 py-2 text-sm font-medium"
            :style="{
              borderColor: form.primary_color,
              color: form.primary_color,
              borderRadius:
                form.button_style === 'pill'
                  ? '999px'
                  : form.button_style === 'square'
                    ? '0px'
                    : form.border_radius,
            }"
          >
            Secondary Button
          </button>
        </div>
      </div>

      <div class="flex items-center justify-center">
        <div
          class="flex h-40 w-40 items-center justify-center rounded-3xl border"
          :style="{
            borderColor: form.primary_color,
            background:
              `linear-gradient(135deg, ${form.primary_color}22, ${form.accent_color}18)`,
            boxShadow: `0 0 80px ${form.primary_color}44`,
          }"
        >
          <span
            class="text-5xl font-black tracking-tight"
            :style="{
              color: form.primary_color,
              textShadow: `0 0 24px ${form.primary_color}55`,
            }"
          >
            M
          </span>
        </div>
      </div>
    </div>

    <!-- CARDS / SURFACE ONLY -->
    <div class="relative grid gap-4 px-6 pb-10 md:grid-cols-3">
      <div
        v-for="n in 3"
        :key="n"
        class="rounded-xl border p-4"
        :style="{
          backgroundColor:
            form.card_style === 'glass'
              ? `${form.surface_color}99`
              : form.surface_color,
          borderColor: form.secondary_color,
          color: form.text_color,
          borderRadius:
            form.card_style === 'soft'
              ? form.border_radius
              : '0.75rem',
          boxShadow:
            form.card_style === 'shadow'
              ? `0 20px 40px ${form.primary_color}22`
              : 'none',
          backdropFilter:
            form.card_style === 'glass'
              ? 'blur(16px)'
              : 'none',
        }"
      >
        <div
          class="mb-3 h-2 w-10 rounded"
          :style="{ backgroundColor: form.primary_color }"
        />

        <p class="font-semibold">
          Card Preview
        </p>

        <p
          class="mt-1 text-sm"
          :style="{ color: form.muted_text_color }"
        >
          Example content
        </p>
      </div>
    </div>
  </div>

  <!-- FOOTER ONLY -->
  <div
    class="border-t px-6 py-5"
    :style="{
      backgroundColor:
        form.footer_style === 'light'
          ? '#FFFFFF'
          : form.footer_background,
      color:
        form.footer_style === 'light'
          ? '#111827'
          : form.footer_text_color,
      borderColor:
        form.footer_style === 'light'
          ? '#E5E7EB'
          : form.footer_border_color,
    }"
  >
    <div class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <span>Meinova</span>

      <div class="flex gap-4">
        <span
          :style="{
            color:
              form.footer_style === 'light'
                ? '#6B7280'
                : form.footer_muted_color,
          }"
        >
          Terms
        </span>

        <span
          :style="{
            color:
              form.footer_style === 'light'
                ? '#6B7280'
                : form.footer_muted_color,
          }"
        >
          Privacy Policy
        </span>
      </div>
    </div>
    </div>
    </div>
    
    <div class="flex justify-end">
      <Button type="submit" :disabled="loading">
        {{ loading ? "Saving..." : "Save Theme Template" }}
      </Button>
    </div>
  </form>
</template>
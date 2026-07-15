<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import ProjectsPreviewRenderer from "./previews/ProjectsPreviewRenderer.vue"

const api = useApi()

type ProjectItem = {
  slug: string
  name: string
  label: string
  location: string
  description: string
  status: string
  category: string
  country: string
  image: string
  url: string
  x: number
  y: number
}

const model = defineModel<Record<string, any>>({
  default: {
    layout: "map_showcase",
    theme: "dark",
    eyebrow: "Project Location",
    title: "",
    subtitle: "",
    map_image: "/images/indonesia-map.svg",
    projects: [],
  },
})

function update(key: string, value: any) {
  model.value = {
    ...model.value,
    [key]: value,
  }
}

function projects(): ProjectItem[] {
  return Array.isArray(model.value.projects) ? model.value.projects : []
}

function createProject(): ProjectItem {
  return {
    slug: "",
    name: "",
    label: "",
    location: "",
    description: "",
    status: "Active",
    category: "Mining",
    country: "Indonesia",
    image: "",
    url: "",
    x: 50,
    y: 50,
  }
}

function sync(next: ProjectItem[]) {
  update("projects", next)
}

function addProject() {
  sync([...projects(), createProject()])
}

function removeProject(index: number) {
  sync(projects().filter((_, i) => i !== Number(index)))
}

function updateProject(index: number, key: keyof ProjectItem, value: any) {
  const next: ProjectItem[] = projects().map((item) => ({
    slug: item.slug ?? "",
    name: item.name ?? "",
    label: item.label ?? "",
    location: item.location ?? "",
    description: item.description ?? "",
    status: item.status ?? "",
    category: item.category ?? "",
    country: item.country ?? "",
    image: item.image ?? "",
    url: item.url ?? "",
    x: Number(item.x ?? 50),
    y: Number(item.y ?? 50),
  }))

  const current = next[index] ?? createProject()

  next[index] = {
    ...current,
    [key]: value,
  }

  sync(next)
}

async function uploadMapImage(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]

  if (!file) return

  const fd = new FormData()
  fd.append("file", file)
  fd.append("folder", "projects")

  const res: any = await api.request("api/cms/section-images/upload/", {
    method: "POST",
    body: fd,
  })

  update("map_image", res.url)
  input.value = ""
}

async function uploadProjectImage(index: number, event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]

  if (!file) return

  const fd = new FormData()
  fd.append("file", file)
  fd.append("folder", "projects")

  const res: any = await api.request("api/cms/section-images/upload/", {
    method: "POST",
    body: fd,
  })

  updateProject(index, "image", res.url)
  input.value = ""
}

const hasMap = computed(() =>
  ["map_showcase", "interactive_map"].includes(model.value.layout ?? "map_showcase")
)

const hasProjectImages = computed(() =>
  ["projects_grid", "project_cards"].includes(model.value.layout ?? "map_showcase")
)
</script>

<template>
  <div class="grid gap-6 rounded-2xl border p-5">
    <div>
      <h3 class="font-semibold">Projects Builder</h3>
      <p class="text-xs text-muted-foreground">
        Build project sections for mining sites, branches, operations, construction, property, or regional presence.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div class="grid gap-2">
        <label class="text-sm font-medium">Layout</label>
        <Select :model-value="model.layout ?? 'map_showcase'" @update:model-value="update('layout', $event)">
          <SelectTrigger class="w-full">
            <SelectValue placeholder="Select layout" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="map_showcase">Map Showcase</SelectItem>
              <SelectItem value="projects_grid">Projects Grid</SelectItem>
              <SelectItem value="project_cards">Project Cards</SelectItem>
              <SelectItem value="interactive_map">Interactive Map</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

    <div class="grid gap-2">
      <label class="text-sm font-medium">Eyebrow</label>
      <Input
        :model-value="model.eyebrow ?? ''"
        placeholder="Project Location"
        @update:model-value="update('eyebrow', String($event))"
      />
    </div>
      
    </div>

    <div class="grid gap-2">
      <label class="text-sm font-medium">Title</label>
      <Input
        :model-value="model.title ?? ''"
        placeholder="Strategic project locations across Indonesia"
        @update:model-value="update('title', String($event))"
      />
    </div>

    <div class="grid gap-2">
      <label class="text-sm font-medium">Subtitle</label>
      <Textarea
        :model-value="model.subtitle ?? ''"
        rows="3"
        placeholder="Integrated project locations supporting operations and long-term growth."
        @update:model-value="update('subtitle', String($event))"
      />
    </div>

    <div v-if="hasMap" class="grid gap-3">
      <label class="text-sm font-medium">Map Image</label>

      <div class="grid gap-4 md:grid-cols-[180px_1fr]">
        <div class="aspect-[8/5] overflow-hidden rounded-xl border bg-muted">
          <img
            v-if="model.map_image"
            :src="model.map_image"
            class="h-full w-full object-contain p-3"
          />

          <div v-else class="grid h-full place-items-center text-xs text-muted-foreground">
            Map Image
          </div>
        </div>

        <div class="grid content-start gap-3">
          <input
            type="file"
            accept="image/*"
            class="block w-full text-sm"
            @change="uploadMapImage"
          />

          <Input
            :model-value="model.map_image ?? ''"
            placeholder="/images/indonesia-map.svg"
            @update:model-value="update('map_image', String($event))"
          />
        </div>
      </div>
    </div>

    <div class="grid gap-4">
      <div class="flex items-center justify-between">
        <div>
          <h4 class="font-semibold">Projects</h4>
          <p class="text-xs text-muted-foreground">
            Add project/site information, location, status, and optional map position.
          </p>
        </div>

        <Button type="button" variant="outline" size="sm" @click="addProject">
          Add Project
        </Button>
      </div>

      <div
        v-for="(project, index) in projects()"
        :key="index"
        class="grid gap-4 rounded-2xl border p-4"
      >
        <div class="flex items-center justify-between">
          <p class="text-sm font-medium">Project {{ Number(index) + 1 }}</p>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            class="text-destructive"
            @click="removeProject(Number(index))"
          >
            Remove
          </Button>
        </div>

        <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Input
            :model-value="project.slug ?? ''"
            placeholder="pulau-gebe"
            @update:model-value="updateProject(Number(index), 'slug', String($event))"
          />

          <Input
            :model-value="project.name ?? ''"
            placeholder="Pulau Gebe"
            @update:model-value="updateProject(Number(index), 'name', String($event))"
          />
        </div>

        <Input
          :model-value="project.label ?? ''"
          placeholder="Pulau Gebe Project"
          @update:model-value="updateProject(Number(index), 'label', String($event))"
        />

        <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Input
            :model-value="project.location ?? ''"
            placeholder="Maluku Utara, Indonesia"
            @update:model-value="updateProject(Number(index), 'location', String($event))"
          />

          <Input
            :model-value="project.category ?? ''"
            placeholder="Mining / Construction / Property"
            @update:model-value="updateProject(Number(index), 'category', String($event))"
          />
        </div>

        <Textarea
          :model-value="project.description ?? ''"
          rows="3"
          placeholder="North Maluku integrated nickel operation area."
          @update:model-value="updateProject(Number(index), 'description', String($event))"
        />

        <div class="grid grid-cols-1 gap-3 md:grid-cols-3">
          <Input
            :model-value="project.status ?? ''"
            placeholder="Active Site"
            @update:model-value="updateProject(Number(index), 'status', String($event))"
          />

          <Input
            :model-value="project.country ?? ''"
            placeholder="Indonesia"
            @update:model-value="updateProject(Number(index), 'country', String($event))"
          />

          <Input
            :model-value="project.url ?? ''"
            placeholder="/projects/pulau-gebe"
            @update:model-value="updateProject(Number(index), 'url', String($event))"
          />
        </div>

        <div v-if="hasProjectImages" class="grid gap-3">
          <label class="text-xs font-medium text-muted-foreground">Project Image</label>

          <div class="grid gap-4 md:grid-cols-[160px_1fr]">
            <div class="aspect-[8/5] overflow-hidden rounded-xl border bg-muted">
              <img
                v-if="project.image"
                :src="project.image"
                class="h-full w-full object-cover object-center"
              />

              <div v-else class="grid h-full place-items-center text-xs text-muted-foreground">
                Project Image
              </div>
            </div>

            <div class="grid content-start gap-3">
              <input
                type="file"
                accept="image/*"
                class="block w-full text-sm"
                @change="uploadProjectImage(Number(index), $event)"
              />

              <Input
                :model-value="project.image ?? ''"
                readonly
                placeholder="Uploaded image URL"
              />
            </div>
          </div>
        </div>

        <div v-if="hasMap" class="grid grid-cols-2 gap-3">
          <div class="grid gap-2">
            <label class="text-xs font-medium text-muted-foreground">X Position (%)</label>
            <Input
              type="number"
              :model-value="project.x ?? 50"
              placeholder="72"
              @update:model-value="updateProject(Number(index), 'x', Number($event))"
            />
          </div>

          <div class="grid gap-2">
            <label class="text-xs font-medium text-muted-foreground">Y Position (%)</label>
            <Input
              type="number"
              :model-value="project.y ?? 50"
              placeholder="35"
              @update:model-value="updateProject(Number(index), 'y', Number($event))"
            />
          </div>
        </div>
      </div>

      <div
        v-if="!projects().length"
        class="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground"
      >
        No projects yet. Click Add Project.
      </div>
    </div>

    <ProjectsPreviewRenderer :data="model" />
  </div>
</template>
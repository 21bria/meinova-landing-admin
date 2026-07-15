<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import TeamPreviewRenderer from "./previews/TeamPreviewRenderer.vue"

const api = useApi()

type TeamMember = {
  photo: string
  name: string
  position: string
  email: string
  phone: string
  linkedin: string
  instagram: string
  description: string
  sort_order: number
}

const model = defineModel<Record<string, any>>({
  default: {
    layout: "leadership_grid",
    eyebrow: "Leadership",
    title: "Meet Our Leadership Team",
    subtitle: "",
    members: [],
  },
})

function update(key: string, value: any) {
  model.value = {
    ...model.value,
    [key]: value,
  }
}

function members(): TeamMember[] {
  return Array.isArray(model.value.members) ? model.value.members : []
}

function sync(nextMembers: TeamMember[]) {
  update("members", nextMembers)
}

function createMember(): TeamMember {
  return {
    photo: "",
    name: "",
    position: "",
    description: "",
    email: "",
    phone: "",
    linkedin: "",
    instagram: "",
    sort_order: 0,
  }
}

function addMember() {
  sync([...members(), createMember()])
}

function removeMember(index: number) {
  sync(members().filter((_, i) => i !== Number(index)))
}

function updateMember(index: number, key: keyof TeamMember, value: any) {
  const next: TeamMember[] = members().map((member) => ({
    photo: member.photo ?? "",
    name: member.name ?? "",
    position: member.position ?? "",
    description: member.description ?? "",
    email: member.email ?? "",
    phone: member.phone ?? "",
    linkedin: member.linkedin ?? "",
    instagram: member.instagram ?? "",
    sort_order: Number(member.sort_order ?? 0),
  }))

  const current = next[index] ?? createMember()

  next[index] = {
    ...current,
    [key]: value,
  }

  sync(next)
}

async function uploadMemberPhoto(event: Event, index: number) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]

  if (!file) return

  const fd = new FormData()
  fd.append("file", file)
  fd.append("folder", "team")

  const res: any = await api.request("api/cms/section-images/upload/", {
    method: "POST",
    body: fd,
  })

  updateMember(index, "photo", res.url)

  input.value = ""
}

function removeMemberPhoto(index: number) {
  updateMember(index, "photo", "")
}
</script>

<template>
  <div class="grid gap-5 rounded-2xl border p-5">
    <div class="flex items-center justify-between">
      <div>
        <h3 class="font-semibold">
          Team Builder
        </h3>

        <p class="text-xs text-muted-foreground">
          Use for management team, board members, executive profiles, and organization structure.
        </p>
      </div>

      <Button type="button" variant="outline" size="sm" @click="addMember">
        + Add Member
      </Button>
    </div>

    <div class="grid gap-4 md:grid-cols-2">
      <div class="grid gap-2">
        <label class="text-sm font-medium">
          Layout
        </label>

        <Select :model-value="model.layout ?? 'leadership_grid'" @update:model-value="update('layout', $event)">
          <SelectTrigger class="w-full">
            <SelectValue placeholder="Select layout" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="leadership_grid">Leadership Grid</SelectItem>
              <SelectItem value="executive_cards">Executive Cards</SelectItem>
              <SelectItem value="featured_leader">Featured Leader</SelectItem>
              <SelectItem value="org_structure">Organization Structure</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">
          Eyebrow
        </label>

        <Input
          :model-value="model.eyebrow ?? ''"
          placeholder="Leadership"
          @update:model-value="update('eyebrow', String($event))"
        />
      </div>
    </div>

    <div class="grid gap-2">
      <label class="text-sm font-medium"> Title  </label>
      <Input
        :model-value="model.title ?? ''"
        placeholder="Meet Our Leadership Team"
        @update:model-value="update('title', String($event))"
      />
    </div>

    <div class="grid gap-2">
      <label class="text-sm font-medium">Subtitle</label>
      <Textarea
        :model-value="model.subtitle ?? ''"
        rows="3"
        placeholder="Short description about the leadership team."
        @update:model-value="update('subtitle', String($event))"
      />
    </div>

    <div class="grid gap-4">
      <div class="flex items-center justify-between">
        <h4 class="font-semibold">Team Members</h4>
        <Button type="button" variant="outline" size="sm" @click="addMember">
          + Add Member
        </Button>
      </div>

      <div
        v-for="(member, index) in members()"
        :key="index"
        class="grid gap-4 rounded-xl border p-4"
      >
        <div class="flex items-center justify-between">
          <p class="text-sm font-semibold">Member {{ Number(index) + 1 }}</p>

          <Button type="button" variant="ghost" size="sm" class="text-destructive" @click="removeMember(Number(index))" >
            Remove
          </Button>
        </div>

        <div class="grid gap-4 md:grid-cols-[160px_1fr]">
          <div class="aspect-[4/5] overflow-hidden rounded-xl border bg-muted">
            <img
              v-if="member.photo"
              :src="member.photo"
              class="h-full w-full object-cover object-center"
            />

            <div v-else class="grid h-full place-items-center text-xs text-muted-foreground">
              No Photo
            </div>
          </div>

          <div class="grid content-start gap-3">
            <div class="grid gap-2">
              <label class="text-xs font-medium text-muted-foreground">
                Upload Photo
              </label>

              <input
                type="file"
                accept="image/*"
                class="block w-full text-sm"
                @change="uploadMemberPhoto($event, Number(index))"
              />
            </div>

            <Input
              :model-value="member.photo ?? ''"
              readonly
              placeholder="Uploaded photo URL"
            />

            <div v-if="member.photo" class="flex justify-end">
              <Button
                type="button"
                variant="outline"
                size="sm"
                class="text-destructive"
                @click="removeMemberPhoto(Number(index))"
              >
                Remove Photo
              </Button>
            </div>

            <Input
              :model-value="member.name ?? ''"
              placeholder="Full Name"
              @update:model-value="updateMember(Number(index), 'name', String($event))"
            />

            <Input
              :model-value="member.position ?? ''"
              placeholder="Position / Job Title"
              @update:model-value="updateMember(Number(index), 'position', String($event))"
            />
          </div>
        </div>

        <Textarea
          :model-value="member.description ?? ''"
          rows="3"
          placeholder="Short profile, responsibility, or leadership message."
          @update:model-value="updateMember(Number(index), 'description', String($event))"
        />

        <div class="grid gap-4 md:grid-cols-2">
          <Input
            :model-value="member.email ?? ''"
            placeholder="Email"
            @update:model-value="updateMember(Number(index), 'email', String($event))"
          />

          <Input
            :model-value="member.phone ?? ''"
            placeholder="Phone"
            @update:model-value="updateMember(Number(index), 'phone', String($event))"
          />

          <Input
            :model-value="member.linkedin ?? ''"
            placeholder="LinkedIn URL"
            @update:model-value="updateMember(Number(index), 'linkedin', String($event))"
          />

          <Input
            :model-value="member.instagram ?? ''"
            placeholder="Instagram URL"
            @update:model-value="updateMember(Number(index), 'instagram', String($event))"
          />
        </div>

        <div class="grid gap-2">
          <label class="text-sm font-medium">
            Sort Order
          </label>

          <Input
            :model-value="member.sort_order ?? 0"
            type="number"
            placeholder="0"
            @update:model-value="updateMember(Number(index), 'sort_order', Number($event))"
          />
        </div>
      </div>

      <div
        v-if="!members().length"
        class="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground"
      >
        No team members yet. Click Add Member.
      </div>
    </div>

    <TeamPreviewRenderer :data="model" />
  </div>
</template>
<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import CardsPreviewRenderer from "./previews/CardsPreviewRenderer.vue"

type CardItem = {
  metric: string
  title: string
  description: string
  icon: string
  url: string
}

const model = defineModel<Record<string, any>>({
  default: {
    eyebrow: "",
    layout: "dark_operational",
    columns: 3,
    items: [],
  },
})

function update(key: string, value: any) {
  model.value = {
    ...model.value,
    [key]: value,
  }
}

function items(): CardItem[] {
  return Array.isArray(model.value.items)
    ? model.value.items
    : []
}

function sync(nextItems: CardItem[]) {
  update("items", nextItems)
}

function createItem(): CardItem {
  return {
    metric: "",
    title: "",
    description: "",
    icon: "",
    url: "",
  }
}

function addItem() {
  sync([...items(), createItem()])
}

function removeItem(index: number) {
  sync(items().filter((_, i) => i !== Number(index)))
}

function updateItem(index: number, key: keyof CardItem, value: string) {
  const next: CardItem[] = items().map((item) => ({
    metric: item.metric ?? "",
    title: item.title ?? "",
    description: item.description ?? "",
    icon: item.icon ?? "",
    url: item.url ?? "",
  }))

  const current = next[index] ?? createItem()

  next[index] = {
    ...current,
    [key]: value,
  }

  sync(next)
}
</script>

<template>
  <div class="grid gap-5 rounded-2xl border p-5">
    <div class="flex items-center justify-between gap-4">
      <div>
        <h3 class="font-semibold">
          Cards Builder
        </h3>

        <p class="text-xs text-muted-foreground">
          Build card sections for operational blocks, services, features, business units, or process steps.
        </p>
      </div>

      <Button type="button" variant="outline" size="sm" @click="addItem">
        + Add Card
      </Button>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-3">

      <div class="grid gap-2">
        <label class="text-sm font-medium">
          Eyebrow
        </label>

        <Input :model-value="model.eyebrow ?? ''" placeholder="Operational Excellence"
          @update:model-value="update('eyebrow', String($event))" />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">
          Layout
        </label>

        <Select :model-value="model.layout ?? 'dark_operational'"
          @update:model-value="update('layout', $event as string)">
          <SelectTrigger class="w-full">
            <SelectValue placeholder="Select layout" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="dark_operational">
                Dark Operational
              </SelectItem>
              <SelectItem value="light_cards">
                Light Cards
              </SelectItem>
              <SelectItem value="minimal_cards">
                Minimal Cards
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>


      <div class="grid gap-2">
        <label class="text-sm font-medium">
          Columns
        </label>

        <Select :model-value="String(model.columns ?? 3)" @update:model-value="update('columns', Number($event))">
          <SelectTrigger class="w-full">
            <SelectValue placeholder="Select columns" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="2">2 Columns</SelectItem>
              <SelectItem value="3">3 Columns</SelectItem>
              <SelectItem value="4">4 Columns</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>

    <div class="grid gap-4">
      <div class="flex items-center justify-between">
        <div>
          <h4 class="font-semibold">
            Cards
          </h4>

          <p class="text-xs text-muted-foreground">
            Add card title, description, optional metric, icon, and URL.
          </p>
        </div>

        <Button type="button" variant="outline" size="sm" @click="addItem">
          + Add Card
        </Button>
      </div>

      <div v-for="(item, index) in items()" :key="index" class="grid gap-4 rounded-xl border p-4">
        <div class="flex items-center justify-between">
          <p class="text-sm font-semibold">
            Card {{ Number(index) + 1 }}
          </p>

          <Button type="button" variant="ghost" size="sm" class="text-destructive" @click="removeItem(Number(index))">
            Remove
          </Button>
        </div>

        <div class="grid gap-3">
          <Input
            :model-value="item.metric ?? ''"
            placeholder="01"
            @update:model-value="updateItem(Number(index), 'metric', String($event))"
          />

          <Input
            :model-value="item.title ?? ''"
            placeholder="Innovation & Technology"
            @update:model-value="updateItem(Number(index), 'title', String($event))"
          />

          <Textarea
            :model-value="item.description ?? ''"
            rows="3"
            placeholder="Brief description about this feature, service, value, or business capability."
            @update:model-value="updateItem(Number(index), 'description', String($event))"
          />

          <Input
            :model-value="item.icon ?? ''"
            placeholder="rocket, shield, building, users"
            @update:model-value="updateItem(Number(index), 'icon', String($event))"
          />

          <Input
            :model-value="item.url ?? ''"
            placeholder="/services"
            @update:model-value="updateItem(Number(index), 'url', String($event))"
          />
      </div>
      </div>

      <div v-if="!items().length" class="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">
        No cards yet. Click Add Card.
      </div>
    </div>

    <CardsPreviewRenderer :data="model" />
  </div>
</template>
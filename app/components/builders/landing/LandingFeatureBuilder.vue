<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import LandingPreviewRenderer from "./previews/LandingPreviewRenderer.vue"

type LandingStat = {
  label: string
  value: string
  description: string
}

type LandingCard = {
  icon: string
  title: string
  description: string
}

const model = defineModel<Record<string, any>>({
  default: {
    eyebrow: "",
    primary_button_text: "",
    primary_button_url: "",
    secondary_button_text: "",
    secondary_button_url: "",
    theme: "dark",
    layout: "hero_stats_cards",
    stats: [],
    cards: [],
  },
})

function update(key: string, value: any) {
  model.value = {
    ...model.value,
    [key]: value,
  }
}

function stats(): LandingStat[] {
  return Array.isArray(model.value.stats) ? model.value.stats : []
}

function cards(): LandingCard[] {
  return Array.isArray(model.value.cards) ? model.value.cards : []
}

function addStat() {
  update("stats", [
    ...stats(),
    {
      label: "",
      value: "",
      description: "",
    },
  ])
}

function updateStat(index: number, key: keyof LandingStat, value: string) {
  const next: LandingStat[] = stats().map((item) => ({
    label: item.label ?? "",
    value: item.value ?? "",
    description: item.description ?? "",
  }))

  const current = next[index] ?? {
    label: "",
    value: "",
    description: "",
  }

  next[index] = {
    ...current,
    [key]: value,
  }

  update("stats", next)
}

function removeStat(index: number) {
  update(
    "stats",
    stats().filter((_, i) => i !== index)
  )
}

function addCard() {
  update("cards", [
    ...cards(),
    {
      icon: "",
      title: "",
      description: "",
    },
  ])
}

function updateCard(index: number, key: keyof LandingCard, value: string) {
  const next: LandingCard[] = cards().map((item) => ({
    icon: item.icon ?? "",
    title: item.title ?? "",
    description: item.description ?? "",
  }))

  const current = next[index] ?? {
    icon: "",
    title: "",
    description: "",
  }

  next[index] = {
    ...current,
    [key]: value,
  }

  update("cards", next)
}

function removeCard(index: number) {
  update(
    "cards",
    cards().filter((_, i) => i !== index)
  )
}
</script>

<template>
  <div class="grid gap-6 rounded-2xl border p-5">
    <div>
      <h3 class="font-semibold">
        Landing Feature Builder
      </h3>

      <p class="text-xs text-muted-foreground">
        Build landing feature sections with headline content, KPI stats, CTA buttons, and feature cards.
      </p>
    </div>

    <div class="grid gap-2">
      <label class="text-sm font-medium">Eyebrow</label>

      <Input
        :model-value="model.eyebrow ?? ''"
        placeholder="Sustainability & ESG"
        @update:model-value="update('eyebrow', String($event))"
      />
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div class="grid gap-2">
        <label class="text-sm font-medium">Primary Button Text</label>

        <Input
          :model-value="model.primary_button_text ?? ''"
          placeholder="ESG Report"
          @update:model-value="update('primary_button_text', String($event))"
        />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Primary Button URL</label>

        <Input
          :model-value="model.primary_button_url ?? ''"
          placeholder="/sustainability/esg"
          @update:model-value="update('primary_button_url', String($event))"
        />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Secondary Button Text</label>

        <Input
          :model-value="model.secondary_button_text ?? ''"
          placeholder="Sustainability Strategy"
          @update:model-value="update('secondary_button_text', String($event))"
        />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Secondary Button URL</label>

        <Input
          :model-value="model.secondary_button_url ?? ''"
          placeholder="/sustainability"
          @update:model-value="update('secondary_button_url', String($event))"
        />
      </div>
    </div>

    <div class="grid gap-2">
      <label class="text-sm font-medium">Layout</label>
      <Select :model-value="model.layout ?? 'hero_stats_cards'" @update:model-value="update('layout', $event)" >
        <SelectTrigger class="w-full">
          <SelectValue placeholder="Select layout" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="hero_stats_cards">Hero + Stats + Cards</SelectItem>
            <SelectItem value="hero_cards">Hero + Cards</SelectItem>
            <SelectItem value="stats_only">Stats Only</SelectItem>
            <SelectItem value="feature_cards">Feature Cards</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>

    <div
      v-if="model.layout !== 'feature_cards'" class="grid gap-4">
      <div class="flex items-center justify-between">
        <div>
          <h4 class="font-semibold">Stats</h4>
          <p class="text-xs text-muted-foreground">
            Add KPI numbers, operational metrics, or summary highlights.
          </p>
        </div>

        <Button type="button" variant="outline" size="sm" @click="addStat" >
          Add Stat
        </Button>
      </div>

      <div v-for="(stat, index) in stats()" :key="index" class="grid gap-3 rounded-xl border p-4">
        <div class="flex items-center justify-between">
          <p class="text-sm font-medium">
            Stat {{ Number(index) + 1 }}
          </p>

          <Button type="button"variant="ghost"size="sm"@click="removeStat(Number(index))">
            Remove
          </Button>
        </div>

        <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Input
            :model-value="stat.label ?? ''"
            placeholder="Operational Sites"
            @update:model-value="updateStat(Number(index), 'label', String($event))"
          />

          <Input
            :model-value="stat.value ?? ''"
            placeholder="03"
            @update:model-value="updateStat(Number(index), 'value', String($event))"
          />
        </div>

        <Textarea
          :model-value="stat.description ?? ''"
          rows="3"
          placeholder="Integrated mining and logistics operation areas."
          @update:model-value="updateStat(Number(index), 'description', String($event))"
        />
      </div>
    </div>

    <div v-if="model.layout !== 'stats_only'"class="grid gap-4" >
      <div class="flex items-center justify-between">
        <div>
          <h4 class="font-semibold">Feature Cards</h4>
          <p class="text-xs text-muted-foreground">
            Add feature highlights, programs, services, or key value cards.
          </p>
        </div>

        <Button  type="button"variant="outline"size="sm"@click="addCard">
          Add Card
        </Button>
      </div>

      <div v-for="(card, index) in cards()" :key="index" class="grid gap-3 rounded-xl border p-4">
        <div class="flex items-center justify-between">
          <p class="text-sm font-medium">
            Card {{ Number(index) + 1 }}
          </p>

          <Button type="button" variant="ghost" size="sm" @click="removeCard(Number(index))">
            Remove
          </Button>
        </div>

        <Input
          :model-value="card.icon ?? ''"
          placeholder="🌱"
          @update:model-value="updateCard(Number(index), 'icon', String($event))"
        />

        <Input
          :model-value="card.title ?? ''"
          placeholder="Environmental Responsibility"
          @update:model-value="updateCard(Number(index), 'title', String($event))"
        />

        <Textarea
          :model-value="card.description ?? ''"
          rows="3"
          placeholder="Continuous monitoring and responsible resource management."
          @update:model-value="updateCard(Number(index), 'description', String($event))"
        />
      </div>
    </div>

    <LandingPreviewRenderer :data="model" />
  </div>
</template>
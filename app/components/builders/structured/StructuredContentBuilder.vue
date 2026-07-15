<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import StructuredPreviewRenderer from "./previews/StructuredPreviewRenderer.vue"
const activeLayout = computed(() => model.value.layout ?? "cards_blocks")

const showCards = computed(() =>
  ["cards_blocks", "feature_grid", "esg"].includes(activeLayout.value)
)

const showBlocks = computed(() =>
  [
    "cards_blocks",
    "esg",
    "timeline",
    "bullet",
    "check",
    "number",
    "icon",
  ].includes(activeLayout.value)
)


type StructuredCard = {
  eyebrow: string
  title: string
  description: string
}

type StructuredBlock = {
  title: string
  description: string
}

const model = defineModel<Record<string, any>>({
  default: {
    layout: "esg",
    header: {
      eyebrow: "",
      title: "",
      description: "",
    },
    cards: [],
    blocks: [],
    quote: "",
  },
})

function update(key: string, value: any) {
  model.value = {
    ...model.value,
    [key]: value,
  }
}

function updateHeader(key: string, value: any) {
  model.value = {
    ...model.value,
    header: {
      ...(model.value.header ?? {}),
      [key]: value,
    },
  }
}

function cards(): StructuredCard[] {
  return Array.isArray(model.value.cards) ? model.value.cards : []
}

function blocks(): StructuredBlock[] {
  return Array.isArray(model.value.blocks) ? model.value.blocks : []
}

function addCard() {
  update("cards", [
    ...cards(),
    {
      eyebrow: "",
      title: "",
      description: "",
    },
  ])
}

function updateCard(index: number, key: keyof StructuredCard, value: string) {
  const next: StructuredCard[] = cards().map((item) => ({
    eyebrow: item.eyebrow ?? "",
    title: item.title ?? "",
    description: item.description ?? "",
  }))

  const current = next[index] ?? {
    eyebrow: "",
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

function addBlock() {
  update("blocks", [
    ...blocks(),
    {
      title: "",
      description: "",
    },
  ])
}

function updateBlock(index: number, key: keyof StructuredBlock, value: string) {
  const next: StructuredBlock[] = blocks().map((item) => ({
    title: item.title ?? "",
    description: item.description ?? "",
  }))

  const current = next[index] ?? {
    title: "",
    description: "",
  }

  next[index] = {
    ...current,
    [key]: value,
  }

  update("blocks", next)
}

function removeBlock(index: number) {
  update(
    "blocks",
    blocks().filter((_, i) => i !== index)
  )
}
</script>

<template>
  <div class="grid gap-6 rounded-2xl border p-5">
    <div>
      <h3 class="font-semibold">
        Structured Content Builder
      </h3>

      <p class="text-xs text-muted-foreground">
        Build structured sections for ESG, environment, community, governance, vision mission, and operations content.
      </p>
    </div>

    <!-- <div class="grid gap-2">
      <label class="text-sm font-medium">
        Layout Style
      </label>

      <select :value="model.layout ?? 'esg'" class="h-10 rounded-md border bg-background px-3 text-sm"
        @change="update('layout', ($event.target as HTMLSelectElement).value)">
        <option value="esg">ESG Layout</option>
        <option value="cards_blocks">Cards + Content Blocks</option>
        <option value="feature_grid">Feature Grid</option>
        <option value="timeline">Timeline Layout</option>
        <option value="bullet">Bullet List</option>
        <option value="check">Check List</option>
        <option value="number">Number List</option>
        <option value="icon">Icon Cards</option>
        <option value="quote">Quote Focus</option>
      </select>
    </div> -->
      <div class="grid gap-2">
        <label class="text-sm font-medium">
          Layout Style
        </label>

        <Select :model-value="model.layout ?? 'cards_blocks'" @update:model-value="update('layout', $event)">
          <SelectTrigger class="w-full">
            <SelectValue placeholder="Select layout style" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="cards_blocks">Cards + Content Blocks </SelectItem>
              <SelectItem value="feature_grid">Feature Grid</SelectItem>
              <SelectItem value="timeline">Timeline Layout</SelectItem>
              <SelectItem value="bullet">Bullet List</SelectItem>
              <SelectItem value="check">Check List </SelectItem>
              <SelectItem value="number">Number List</SelectItem>
              <SelectItem value="icon">Icon Cards</SelectItem>
              <SelectItem value="quote">Quote Focus</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    <div class="grid gap-4 rounded-2xl border bg-muted/30 p-4">
      <div>
        <h4 class="font-semibold">
          Section Header
        </h4>

        <p class="text-xs text-muted-foreground">
          Main heading and introduction for this structured section.
        </p>
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Eyebrow</label>

        <Input :model-value="model.header?.eyebrow ?? ''" placeholder="ESG / Environment / Governance"
          @update:model-value="updateHeader('eyebrow', String($event))" />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Title</label>

        <Input :model-value="model.header?.title ?? ''" placeholder="Our ESG Approach"
          @update:model-value="updateHeader('title', String($event))" />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Description</label>

        <Textarea :model-value="model.header?.description ?? ''" rows="3"
          placeholder="Describe the purpose, focus, or summary of this section."
          @update:model-value="updateHeader('description', String($event))" />
      </div>
    </div>

    <div v-if="showCards" class="grid gap-4">
      <div class="flex items-center justify-between">
        <div>
          <h4 class="font-semibold">
            Cards
          </h4>

          <p class="text-xs text-muted-foreground">
            Use cards for ESG pillars, values, categories, or key focus areas.
          </p>
        </div>

        <Button type="button" variant="outline" size="sm" @click="addCard">
          Add Card
        </Button>
      </div>

      <div v-for="(card, index) in cards()" :key="index" class="grid gap-3 rounded-xl border p-4">
        <div class="flex items-center justify-between">
          <p class="text-sm font-medium">
            Card {{ index + 1 }}
          </p>

          <Button type="button" variant="ghost" size="sm" @click="removeCard(index)">
            Remove
          </Button>
        </div>

        <Input :model-value="card.eyebrow ?? ''" placeholder="Environment / Social / Governance"
          @update:model-value="updateCard(index, 'eyebrow', String($event))" />

        <Input :model-value="card.title ?? ''" placeholder="Responsible Resource Management"
          @update:model-value="updateCard(index, 'title', String($event))" />

        <Textarea :model-value="card.description ?? ''" rows="3"
          placeholder="Managing operations with attention to compliance and sustainability."
          @update:model-value="updateCard(index, 'description', String($event))" />
      </div>
    </div>

    <div v-if="showBlocks" class="grid gap-4">
      <div class="flex items-center justify-between">
        <div>
          <h4 class="font-semibold">
            Content Blocks
          </h4>

          <p class="text-xs text-muted-foreground">
            Add detailed blocks such as approaches, principles, mission points, or timeline items.
          </p>
        </div>

        <Button type="button" variant="outline" size="sm" @click="addBlock">
          Add Block
        </Button>
      </div>

      <div v-for="(block, index) in blocks()" :key="index" class="grid gap-3 rounded-xl border p-4">
        <div class="flex items-center justify-between">
          <p class="text-sm font-medium">
            Block {{ index + 1 }}
          </p>

          <Button type="button" variant="ghost" size="sm" @click="removeBlock(index)">
            Remove
          </Button>
        </div>

        <Input :model-value="block.title ?? ''" placeholder="Operational Accountability"
          @update:model-value="updateBlock(index, 'title', String($event))" />

        <Textarea :model-value="block.description ?? ''" rows="3"
          placeholder="We promote clear responsibility across operations."
          @update:model-value="updateBlock(index, 'description', String($event))" />
      </div>
    </div>

    <StructuredPreviewRenderer :data="model" />
  </div>
</template>
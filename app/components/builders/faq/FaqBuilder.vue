<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import FaqPreviewRenderer from "./previews/FaqPreviewRenderer.vue"

type FaqItem = {
  question: string
  answer: string
  category: string
}

const model = defineModel<Record<string, any>>({
  default: {
    layout: "faq_full",
    eyebrow: "FAQ",
    title: "Frequently Asked Questions",
    subtitle: "",
    button_text: "",
    button_url: "",
    items: [],
  },
})

function update(key: string, value: any) {
  model.value = { ...model.value, [key]: value }
}

function items(): FaqItem[] {
  return Array.isArray(model.value.items) ? model.value.items : []
}

function sync(next: FaqItem[]) {
  update("items", next)
}

function createItem(): FaqItem {
  return {
    question: "",
    answer: "",
    category: "",
  }
}

function addItem() {
  sync([...items(), createItem()])
}

function removeItem(index: number) {
  sync(items().filter((_, i) => i !== index))
}

function updateItem(index: number, key: keyof FaqItem, value: string) {
  const next = items().map((item) => ({
    question: item.question ?? "",
    answer: item.answer ?? "",
    category: item.category ?? "",
  }))

  next[index] = {
    ...(next[index] ?? createItem()),
    [key]: value,
  }

  sync(next)
}
</script>

<template>
  <div class="grid gap-5 rounded-2xl border p-5">
    <div class="flex items-center justify-between">
      <div>
        <h3 class="font-semibold">FAQ Builder</h3>
        <p class="text-xs text-muted-foreground">
          Use for FAQ, help center, product questions, career questions, or service explanation.
        </p>
      </div>

      <Button type="button" variant="outline" size="sm" @click="addItem">
        + Add FAQ
      </Button>
    </div>

    <div class="grid gap-4 md:grid-cols-2">
      <div class="grid gap-2">
        <label class="text-sm font-medium">Layout</label>

        <Select :model-value="model.layout ?? 'faq_full'" @update:model-value="update('layout', $event)">
          <SelectTrigger class="w-full">
            <SelectValue placeholder="Select layout" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="faq_full">FAQ Full Width</SelectItem>
              <SelectItem value="faq_right">Text Left + FAQ Right</SelectItem>
              <SelectItem value="faq_left">FAQ Left + Text Right</SelectItem>
              <SelectItem value="faq_grid">FAQ Two Columns</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Eyebrow</label>

        <Input
          :model-value="model.eyebrow ?? ''"
          placeholder="FAQ"
          @update:model-value="update('eyebrow', String($event))"
        />
      </div>
    </div>

    <div class="grid gap-2">
      <label class="text-sm font-medium">Title</label>

      <Input
        :model-value="model.title ?? ''"
        placeholder="Frequently Asked Questions"
        @update:model-value="update('title', String($event))"
      />
    </div>

    <div class="grid gap-2">
      <label class="text-sm font-medium">Subtitle</label>

      <Textarea
        :model-value="model.subtitle ?? ''"
        rows="3"
        placeholder="Short description for this FAQ section."
        @update:model-value="update('subtitle', String($event))"
      />
    </div>

    <div class="grid gap-4 md:grid-cols-2">
      <div class="grid gap-2">
        <label class="text-sm font-medium">Button Text</label>

        <Input
          :model-value="model.button_text ?? ''"
          placeholder="Contact Us"
          @update:model-value="update('button_text', String($event))"
        />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Button URL</label>

        <Input
          :model-value="model.button_url ?? ''"
          placeholder="/contact"
          @update:model-value="update('button_url', String($event))"
        />
      </div>
    </div>

    <div class="grid gap-4">
      <div class="flex items-center justify-between">
        <h4 class="font-semibold">FAQ Items</h4>

        <Button type="button" variant="outline" size="sm" @click="addItem">
          + Add FAQ
        </Button>
      </div>

      <div
        v-for="(item, index) in items()"
        :key="index"
        class="grid gap-4 rounded-xl border p-4"
      >
        <div class="flex items-center justify-between">
          <p class="text-sm font-semibold">
            FAQ {{ index + 1 }}
          </p>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            class="text-destructive"
            @click="removeItem(index)"
          >
            Remove
          </Button>
        </div>

        <Input
          :model-value="item.category ?? ''"
          placeholder="Category, example: Payment"
          @update:model-value="updateItem(index, 'category', String($event))"
        />

        <Input
          :model-value="item.question ?? ''"
          placeholder="Question"
          @update:model-value="updateItem(index, 'question', String($event))"
        />

        <Textarea
          :model-value="item.answer ?? ''"
          rows="4"
          placeholder="Answer"
          @update:model-value="updateItem(index, 'answer', String($event))"
        />
      </div>

      <div
        v-if="!items().length"
        class="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground"
      >
        No FAQ yet. Click Add FAQ.
      </div>
    </div>

    <FaqPreviewRenderer :data="model" />
  </div>
</template>
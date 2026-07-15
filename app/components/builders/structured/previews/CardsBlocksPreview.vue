<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()

const fallbackCards = [
  {
    eyebrow: "Focus",
    title: "Integrated Operations",
    description: "Connect key operational areas into one structured company narrative.",
  },
  {
    eyebrow: "Value",
    title: "Reliable Execution",
    description: "Show how the company delivers consistent and measurable results.",
  },
  {
    eyebrow: "Growth",
    title: "Continuous Improvement",
    description: "Describe how the organization improves over time.",
  },
]

const fallbackBlocks = [
  {
    title: "Clear Direction",
    description: "Use content blocks to explain priorities, principles, and operational approach.",
  },
  {
    title: "Structured Delivery",
    description: "Break complex information into readable sections for public pages.",
  },
]
</script>

<template>
  <div class="relative overflow-hidden rounded-xl border bg-slate-950 p-8 text-white">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.22),transparent_35%)]"></div>

    <div class="relative z-10 grid gap-8">
      <div class="max-w-3xl">
        <p class="text-[10px] font-black uppercase tracking-[0.35em] text-blue-300">
          {{ data.header?.eyebrow || "Structured Content" }}
        </p>

        <h3 class="mt-3 text-4xl font-black tracking-[-0.04em]">
          {{ data.header?.title || "Organize complex content into clear sections." }}
        </h3>

        <p class="mt-3 text-sm leading-7 text-white/60">
          {{ data.header?.description || "Use this layout for values, services, company overview, focus areas, or operational content." }}
        </p>
      </div>

      <div class="grid gap-4 md:grid-cols-3">
        <div
          v-for="(card, index) in (data.cards?.length ? data.cards : fallbackCards)"
          :key="index"
          class="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
        >
          <p class="text-[10px] font-black uppercase tracking-[0.3em] text-blue-300">
            {{ card.eyebrow || "Item" }}
          </p>

          <h4 class="mt-3 text-lg font-black">
            {{ card.title || "Card Title" }}
          </h4>

          <p class="mt-3 text-sm leading-6 text-white/60">
            {{ card.description || "Card description goes here." }}
          </p>
        </div>
      </div>

      <div class="grid gap-3">
        <div
          v-for="(block, index) in (data.blocks?.length ? data.blocks : fallbackBlocks)"
          :key="index"
          class="rounded-2xl border border-white/10 bg-white/5 p-5"
        >
          <h5 class="font-black">
            {{ block.title || "Content Block" }}
          </h5>

          <p class="mt-2 text-sm leading-6 text-white/60">
            {{ block.description || "Detailed explanation for this block." }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
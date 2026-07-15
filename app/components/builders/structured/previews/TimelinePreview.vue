<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()

const fallbackBlocks = [
  {
    title: "Planning",
    description: "Define direction, objectives, and execution stages.",
  },
  {
    title: "Implementation",
    description: "Execute initiatives with measurable operational control.",
  },
  {
    title: "Continuous Improvement",
    description: "Evaluate outcomes and improve the program over time.",
  },
]
</script>
<template>
  <div
    class="relative overflow-hidden rounded-xl border bg-background p-8 text-foreground"
  >
    <div class="grid gap-8">
      <div>
        <p
          class="text-[10px] font-black uppercase tracking-[0.35em] text-orange-500"
        >
          {{ data.header?.eyebrow || "Timeline" }}
        </p>

        <h3
          class="mt-3 max-w-3xl text-4xl font-black tracking-[-0.04em] text-foreground"
        >
          {{
            data.header?.title ||
            "Project roadmap and structured milestones."
          }}
        </h3>

        <p
          class="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground"
        >
          {{
            data.header?.description ||
            "Use this layout for company history, implementation steps, project stages, or long-term programs."
          }}
        </p>
      </div>

      <div class="grid gap-5">
        <div
          v-for="(block, index) in (data.blocks?.length ? data.blocks : fallbackBlocks)"
          :key="index"
          class="grid grid-cols-[auto_1fr] gap-4"
        >
          <div class="grid place-items-center">
            <div
              class="grid h-10 w-10 place-items-center rounded-full bg-orange-500 text-sm font-black text-white"
            >
              {{ Number(index) + 1 }}
            </div>
          </div>

          <div
            class="rounded-2xl border bg-card p-5 text-card-foreground shadow-sm"
          >
            <h4 class="font-black">
              {{ block.title || "Timeline Item" }}
            </h4>

            <p
              class="mt-2 text-sm leading-7 text-muted-foreground"
            >
              {{ block.description || "Timeline description goes here." }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
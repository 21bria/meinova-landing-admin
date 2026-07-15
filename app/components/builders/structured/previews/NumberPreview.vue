<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()

const fallbackItems = [
  {
    title: "Planning",
    description: "Define goals and objectives.",
  },
  {
    title: "Execution",
    description: "Implement operational strategy.",
  },
  {
    title: "Continuous Improvement",
    description: "Review and improve performance.",
  },
]
</script>

<template>
  <div class="rounded-xl border bg-background p-8">
    <h3 class="text-4xl font-black">
      {{ data.header?.title || "Implementation Process" }}
    </h3>

    <div class="mt-8 space-y-6">
      <div
        v-for="(item, index) in (data.items?.length ? data.items : fallbackItems)"
        :key="index"
        class="grid grid-cols-[60px_1fr] gap-4"
      >
        <div
          class="grid h-14 w-14 place-items-center rounded-2xl bg-primary text-lg font-black text-primary-foreground"
        >
          {{ String(Number(index) + 1).padStart(2, "0") }}
        </div>

        <div>
          <h4 class="font-bold">
            {{ item.title }}
          </h4>

          <p class="mt-1 text-sm text-muted-foreground">
            {{ item.description }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
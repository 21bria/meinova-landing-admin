<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()

const fallbackItems = [
  { title: "Operational Visibility" },
  { title: "Integrated Reporting" },
  { title: "Performance Monitoring" },
]
</script>

<template>
  <div class="rounded-xl border bg-background p-8">
    <h3 class="text-3xl font-black">
      {{ data.header?.title || "Why Choose Us" }}
    </h3>

    <div class="mt-8 grid gap-4">
      <div
        v-for="(item, index) in (data.items?.length ? data.items : fallbackItems)"
        :key="index"
        class="flex items-start gap-4 rounded-xl border p-4"
      >
        <div
          class="grid h-7 w-7 place-items-center rounded-full bg-emerald-500 text-xs font-black text-white"
        >
          ✓
        </div>

        <div>
          <h4 class="font-semibold">
            {{ item.title }}
          </h4>

          <p
            v-if="item.description"
            class="mt-1 text-sm text-muted-foreground"
          >
            {{ item.description }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
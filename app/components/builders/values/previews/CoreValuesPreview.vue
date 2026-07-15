<script setup lang="ts">
const props = defineProps<{
  data: Record<string, any>
}>()

const fallbackItems = [
  {
    label: "G",
    title: "Growth",
    points: [
      "We actively promote the growth of our people, organization, and stakeholders.",
      "We remain open-minded and continuously seek new ways to improve.",
    ],
  },
]

const items = computed(() =>
  Array.isArray(props.data.items) && props.data.items.length
    ? props.data.items
    : fallbackItems
)

const activeIndex = ref(0)

const activeItem = computed(() => {
  return items.value[activeIndex.value] ?? items.value[0]
})

const image = computed(() => {
  return (
    activeItem.value?.image ||
    props.data.image_url ||
    props.data.image ||
    ""
  )
})

function next() {
  activeIndex.value =
    activeIndex.value >= items.value.length - 1
      ? 0
      : activeIndex.value + 1
}

function prev() {
  activeIndex.value =
    activeIndex.value <= 0
      ? items.value.length - 1
      : activeIndex.value - 1
}
</script>

<template>
  <section class="relative overflow-hidden rounded-2xl bg-background text-foreground">
    <div
      class="absolute inset-0 opacity-[0.45] bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:96px_96px]" />

    <div class="absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(16,185,129,0.10),transparent_28%)]" />

    <div class="relative z-10 grid min-h-[720px] content-between p-8 md:p-14">
      <div>
        <p class="text-[11px] font-black uppercase tracking-[0.45em] text-orange-600">
          {{ data.eyebrow || "Core Value" }}
        </p>

        <h3 class="mt-4 text-5xl font-black uppercase tracking-[0.22em] text-emerald-400 md:text-3xl">
          {{ activeItem.title || "Value" }}
        </h3>
      </div>

      <div class="flex justify-start">
        <img v-if="image" :src="image" class="h-[310px] w-auto object-contain md:h-[330px]" />
      </div>

      <div class="grid gap-8">
        <div class="grid gap-4">
          <div v-for="(point, index) in activeItem.points ?? []" :key="index" class="flex items-start gap-5">
            <span class="mt-2 h-3 w-3 shrink-0 rounded-full bg-teal-400" />
            <p class="text-xl leading-6 text-muted-foreground md:text-1xl">
              {{ point }}
            </p>
          </div>
        </div>

        <div class="flex gap-4">
          <button type="button"
            class="grid h-12 w-12 place-items-center rounded-full bg-cyan-400 text-3xl text-white shadow-lg transition hover:scale-105"
            @click="prev">
            ←
          </button>

          <button type="button"
            class="grid h-12 w-12 place-items-center rounded-full bg-teal-400 text-3xl text-white shadow-lg transition hover:scale-105"
            @click="next">
            →
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
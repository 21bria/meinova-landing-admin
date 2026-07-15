<script setup lang="ts">
const props = defineProps<{ data: Record<string, any> }>()

const showLeft = computed(() =>
  ["left", "both"].includes(props.data.position ?? "right")
)

const showRight = computed(() =>
  ["right", "both"].includes(props.data.position ?? "right")
)

const visibilityClass = computed(() =>
  props.data.show_on === "all" ? "block" : "hidden lg:block"
)
</script>

<template>
  <div class="relative min-h-[460px] overflow-hidden rounded-xl border bg-background p-8 text-foreground">
    <div class="mx-auto max-w-2xl text-center">
      <p class="text-[10px] font-black uppercase tracking-[0.35em] text-muted-foreground">
        Floating Banner Preview
      </p>

      <h3 class="mt-3 text-3xl font-black">
        This banner floats on the side of the page.
      </h3>

      <p class="mt-3 text-sm leading-7 text-muted-foreground">
        Useful for campaign images, important links, recruitment banners, or promotional visuals.
      </p>
    </div>

    <div
      v-if="showLeft"
      :class="visibilityClass"
      class="absolute left-4 top-20 w-32 overflow-hidden rounded-2xl border bg-card shadow-xl"
    >
      <button
        v-if="data.close_button !== false"
        class="absolute right-2 top-2 z-10 grid h-6 w-6 place-items-center rounded-full bg-background/80 text-xs"
      >
        ×
      </button>

      <img
        v-if="data.image"
        :src="data.image"
        class="aspect-[3/5] w-full object-cover"
      />

      <div
        v-else
        class="grid aspect-[3/5] place-items-center p-3 text-center text-xs text-muted-foreground"
      >
        Left Banner
      </div>
    </div>

    <div
      v-if="showRight"
      :class="visibilityClass"
      class="absolute right-4 top-20 w-32 overflow-hidden rounded-2xl border bg-card shadow-xl"
    >
      <button
        v-if="data.close_button !== false"
        class="absolute right-2 top-2 z-10 grid h-6 w-6 place-items-center rounded-full bg-background/80 text-xs"
      >
        ×
      </button>

      <img
        v-if="data.image"
        :src="data.image"
        class="aspect-[3/5] w-full object-cover"
      />

      <div
        v-else
        class="grid aspect-[3/5] place-items-center p-3 text-center text-xs text-muted-foreground"
      >
        Right Banner
      </div>
    </div>
  </div>
</template>
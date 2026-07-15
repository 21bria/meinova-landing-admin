<script setup lang="ts">
const props = defineProps<{ data: Record<string, any> }>()

// const image = computed(() => props.data.images?.[0]?.url) 
const image = computed(() => {
  const slide = props.data?.slides?.[0]

  return (
    slide?.image ||
    slide?.image_url ||
    props.data?.images?.[0]?.url ||
    props.data?.image ||
    ""
  )
})
</script>

<template>
  <div class="relative grid min-h-80 place-items-center overflow-hidden rounded-xl bg-black text-center text-white">
    <img v-if="image" :src="image" class="absolute inset-0 h-full w-full object-cover opacity-60" />
    <div v-else class="absolute inset-0 bg-[linear-gradient(135deg,#020617,#1e293b,#020617)]"></div>

    <div class="absolute inset-0 bg-black/55"></div>

    <div class="absolute right-4 top-4 rounded-full border border-white/20 px-3 py-1 text-[10px]">
      VIDEO
    </div>

    <div class="relative grid max-w-xl gap-3 p-8">
      <p class="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
        {{ data.eyebrow || "Video Background" }}
      </p>

      <h3 class="text-3xl font-black leading-tight">
        {{ data.title || "Bring Your Brand to Life" }}
      </h3>

      <p class="text-xs leading-5 text-white/70">
        {{ data.subtitle || "Use video background for modern corporate, industrial, and campaign landing pages." }}
      </p>

      <div class="mx-auto rounded-full bg-primary px-4 py-2 text-[11px] font-semibold text-primary-foreground">
        {{ data.primary_button_text || "Watch Intro" }}
      </div>
    </div>
  </div>
</template>
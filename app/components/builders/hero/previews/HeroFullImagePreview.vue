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
  <div class="relative min-h-85 overflow-hidden rounded-xl bg-black text-white">
    <img v-if="image" :src="image" class="absolute inset-0 h-full w-full object-cover" />
    <div v-else class="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-950"></div>

    <div class="absolute inset-0 bg-black/45"></div>
    <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent"></div>
    <div class="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent"></div>

    <div class="relative z-10 flex min-h-85 items-end p-8">
      <div class="grid max-w-xl gap-3">
        <p class="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
          {{ data.eyebrow || "Enterprise Website" }}
        </p>

        <h3 class="text-3xl font-black leading-tight">
          {{ data.title || "Full Background Visual Hero" }}
        </h3>

        <p class="text-xs leading-5 text-white/75">
          {{ data.subtitle || "Use a strong visual background with overlay and clean content focus." }}
        </p>

        <div class="flex gap-2">
          <div class="rounded-full bg-primary px-4 py-2 text-[11px] font-semibold text-primary-foreground">
            {{ data.primary_button_text || "Contact Us" }}
          </div>

          <div class="rounded-full border border-white/30 px-4 py-2 text-[11px] font-semibold">
            {{ data.secondary_button_text || "Our Services" }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
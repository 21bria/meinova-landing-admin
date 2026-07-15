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
  <div class="relative grid min-h-[360px] overflow-hidden rounded-xl bg-black text-white md:grid-cols-[1.05fr_0.95fr]">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_82%_35%,rgba(234,179,8,0.30),transparent_34%)]"></div>
    <div class="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.96),rgba(0,0,0,0.76),rgba(0,0,0,0.92))]"></div>

    <div class="relative z-10 flex flex-col justify-center gap-4 px-7 py-8">
      <p class="text-[10px] font-black uppercase tracking-[0.45em] text-yellow-400">
        {{ data.eyebrow || "CORPORATE TECHNOLOGY" }}
      </p>

      <h3 class="max-w-[440px] text-[34px] font-black leading-[0.98] tracking-[-0.04em]">
        {{ data.title || "Intelligent Digital Ecosystem" }}
      </h3>

      <p class="max-w-[520px] text-sm leading-6 text-white/65">
        {{ data.subtitle || "A flexible website and business platform designed for modern companies." }}
      </p>

      <div class="mt-2 flex items-center gap-4">
        <div class="rounded-full border border-yellow-400 px-5 py-2.5 text-xs font-black shadow-[0_0_25px_rgba(234,179,8,0.25)]">
          {{ data.primary_button_text || "Explore" }}
        </div>

        <div class="text-xs font-black text-white/85">
          {{ data.secondary_button_text || "Learn More" }} →
        </div>
      </div>
    </div>

    <div class="relative z-10 grid min-h-[360px] place-items-center p-7">
      <div class="absolute right-8 top-8 h-52 w-52 rounded-full border border-yellow-400/15"></div>
      <div class="absolute right-16 top-20 h-40 w-64 rotate-12 rounded-full border border-yellow-300/10"></div>

      <div class="relative w-full max-w-[360px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/5 p-2 shadow-[0_35px_80px_rgba(0,0,0,0.55)]">
        <img
          v-if="image"
          :src="image"
          class="aspect-[4/3] w-full rounded-[1rem] object-cover"
        />

        <div
          v-else
          class="grid aspect-[4/3] w-full place-items-center rounded-[1rem] bg-gradient-to-br from-yellow-400/20 via-slate-600/30 to-cyan-400/20 text-xs text-white/50"
        >
          Hero Image
        </div>
      </div>

      <div class="absolute bottom-8 left-8 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur">
        <p class="text-[10px] font-bold uppercase tracking-[0.25em] text-yellow-300">
          Digital Ready
        </p>
        <p class="text-xs text-white/70">
          Modern company profile
        </p>
      </div>
    </div>
  </div>
</template>
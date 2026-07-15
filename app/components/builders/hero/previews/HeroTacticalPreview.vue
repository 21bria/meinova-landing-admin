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
  <div class="relative grid min-h-[420px] overflow-hidden rounded-xl bg-[#050505] text-white md:grid-cols-[0.9fr_1.1fr]">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_35%_45%,rgba(239,68,68,0.18),transparent_32%)]"></div>
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_82%_35%,rgba(249,115,22,0.18),transparent_30%)]"></div>
    <div class="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:70px_70px]"></div>

    <div class="relative z-10 flex flex-col justify-center gap-5 px-8 py-10">
      <p class="text-[10px] font-black uppercase tracking-[0.45em] text-orange-500">
        {{ data.eyebrow || "DIGITAL PLATFORM" }}
      </p>

      <h3 class="max-w-[520px] text-[44px] font-black uppercase leading-[0.98] tracking-[-0.04em] md:text-[58px]">
        {{ data.title || "Build Modern Business Websites" }}
      </h3>

      <p class="max-w-[520px] text-sm leading-7 text-white/68">
        {{ data.subtitle || "Create professional pages, manage content, and publish faster with a flexible website builder." }}
      </p>

      <div class="mt-3 flex items-center gap-4">
        <div class="rounded-none bg-orange-600 px-6 py-3 text-xs font-black uppercase tracking-wider text-white shadow-[0_0_35px_rgba(249,115,22,0.25)]">
          {{ data.primary_button_text || "Get Started" }} →
        </div>

        <div class="text-xs font-black uppercase tracking-wider text-white/80">
          {{ data.secondary_button_text || "Learn More" }}
        </div>
      </div>
    </div>

    <div class="relative z-10 grid min-h-[420px] place-items-center overflow-hidden p-8">
      <div class="absolute left-8 top-12 text-[110px] font-black uppercase leading-none text-orange-900/25 [writing-mode:vertical-rl]">
        MEINOVA
      </div>

      <div class="absolute h-[320px] w-[320px] rounded-full bg-orange-600/10 blur-3xl"></div>

      <div class="relative w-full max-w-[430px]">
        <div class="absolute -left-8 top-10 h-48 w-20 bg-orange-500/30"></div>
        <div class="absolute left-16 top-0 h-64 w-24 bg-orange-400/25"></div>
        <div class="absolute right-20 top-16 h-48 w-24 bg-orange-700/25"></div>

        <img
          v-if="image"
          :src="image"
          class="relative z-10 max-h-[330px] w-full object-contain drop-shadow-[0_40px_70px_rgba(0,0,0,0.7)]"
        />

        <div
          v-else
          class="relative z-10 mx-auto h-72 w-52 rounded-[2rem] bg-gradient-to-br from-orange-500/70 via-slate-700 to-black shadow-[0_40px_90px_rgba(0,0,0,0.8)]"
        ></div>
      </div>
    </div>
  </div>
</template>
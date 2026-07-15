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
  <div class="relative grid min-h-[420px] overflow-hidden rounded-xl bg-slate-950 text-white md:grid-cols-[0.95fr_1.05fr]">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(59,130,246,0.35),transparent_30%)]"></div>
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_85%_45%,rgba(14,165,233,0.18),transparent_34%)]"></div>
    <div class="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:72px_72px]"></div>

    <div class="relative z-10 flex flex-col justify-center gap-5 px-8 py-10">
      <p class="text-[10px] font-black uppercase tracking-[0.42em] text-blue-300">
        {{ data.eyebrow || "CAREER" }}
      </p>

      <h3 class="max-w-[520px] text-[42px] font-black leading-[1.02] tracking-[-0.05em] md:text-[54px]">
        {{ data.title || "Join Our Growing Team" }}
      </h3>

      <p class="max-w-[520px] text-sm leading-7 text-white/68">
        {{ data.subtitle || "Build your career with a team that values innovation, safety, and operational excellence." }}
      </p>

      <div class="mt-3 flex items-center gap-3">
        <div class="rounded-full bg-blue-500 px-6 py-3 text-xs font-bold text-white shadow-[0_20px_45px_rgba(59,130,246,0.28)]">
          {{ data.primary_button_text || "View Positions" }} →
        </div>

        <div class="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-xs font-bold text-white/85 backdrop-blur">
          {{ data.secondary_button_text || "Life at Company" }}
        </div>
      </div>

      <div class="mt-6 grid max-w-md grid-cols-3 gap-3">
        <div class="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur">
          <p class="text-lg font-black">100+</p>
          <p class="text-[10px] text-white/50">People</p>
        </div>

        <div class="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur">
          <p class="text-lg font-black">12</p>
          <p class="text-[10px] text-white/50">Teams</p>
        </div>

        <div class="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur">
          <p class="text-lg font-black">24/7</p>
          <p class="text-[10px] text-white/50">Growth</p>
        </div>
      </div>
    </div>

    <div class="relative z-10 grid min-h-[420px] place-items-center overflow-hidden p-8">
      <div class="absolute right-10 top-10 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"></div>
      <div class="absolute bottom-8 left-8 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl"></div>

      <div class="relative w-full max-w-[470px]">
        <div class="absolute -left-4 top-10 z-20 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 shadow-xl backdrop-blur">
          <p class="text-[10px] font-black uppercase tracking-[0.25em] text-blue-200">
            Hiring
          </p>
          <p class="text-xs text-white/60">
            Open positions
          </p>
        </div>

        <div class="absolute -right-4 bottom-8 z-20 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 shadow-xl backdrop-blur">
          <p class="text-[10px] font-black uppercase tracking-[0.25em] text-cyan-200">
            Culture
          </p>
          <p class="text-xs text-white/60">
            Grow together
          </p>
        </div>

        <div class="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-2 shadow-[0_35px_90px_rgba(0,0,0,0.45)] backdrop-blur">
          <img
            v-if="image"
            :src="image"
            class="h-[320px] w-full rounded-[1.5rem] object-cover"
          />

          <div
            v-else
            class="grid h-[320px] w-full place-items-center rounded-[1.5rem] bg-gradient-to-br from-blue-500/20 via-white/5 to-cyan-400/20 text-xs text-white/50"
          >
            Team / Career Image
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
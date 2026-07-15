<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()
</script>

<template>
  <div class="relative grid min-h-[420px] overflow-hidden rounded-xl bg-black text-white md:grid-cols-[1.05fr_0.95fr]">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(249,115,22,0.18),transparent_30%)]"></div>
    <div class="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:72px_72px]"></div>

    <div class="relative z-10 grid min-h-[420px] place-items-center p-8">
      <div class="relative h-[310px] w-full max-w-[460px]">
        <div class="absolute left-4 top-4 h-44 w-72 bg-[radial-gradient(circle,#fb512f_2px,transparent_2px)] bg-[size:18px_18px] opacity-70"></div>

        <div class="absolute left-10 bottom-0 h-56 w-52 overflow-hidden rounded-2xl border border-white/10 bg-white/10 shadow-2xl">
          <div class="h-full w-full bg-gradient-to-br from-orange-500/30 via-slate-700 to-slate-950"></div>
        </div>

        <div class="absolute right-10 top-0 h-64 w-52 overflow-hidden rounded-2xl border border-white/10 bg-white/10 shadow-2xl">
          <div class="h-full w-full bg-gradient-to-br from-slate-200/20 via-orange-500/20 to-slate-950"></div>
        </div>

        <div class="absolute left-28 top-16 z-20 flex items-center gap-4 rounded-none bg-orange-600 px-8 py-6 shadow-[0_30px_80px_rgba(249,81,47,0.28)]">
          <div class="grid h-12 w-12 place-items-center rounded-full border-4 border-white text-white">
            ✦
          </div>

          <div>
            <p class="text-2xl font-black">
              15+ YEARS
            </p>
            <p class="text-xs font-black uppercase tracking-[0.25em]">
              Of Experience
            </p>
          </div>
        </div>

        <div class="absolute bottom-3 right-0 h-40 w-56 bg-[radial-gradient(circle,#fff_1px,transparent_1px)] bg-[size:16px_16px] opacity-20"></div>
      </div>
    </div>

    <div class="relative z-10 flex flex-col justify-center gap-5 p-8">
      <p class="text-[10px] font-black uppercase tracking-[0.35em] text-orange-500">
        {{ data.eyebrow || "ABOUT" }}
      </p>

      <h3 class="max-w-xl text-[38px] font-black uppercase leading-tight tracking-[-0.03em] md:text-[48px]">
        {{ data.title || "No Mission Too Difficult No Sacrifice Too Great" }}
      </h3>

      <p class="max-w-xl text-sm leading-7 text-white/60">
        {{ data.subtitle || "Use this layout for visual storytelling with images, experience badge, and strong company message." }}
      </p>

      <div
        v-if="data.primary_button_text"
        class="mt-4 w-fit bg-orange-600 px-7 py-3 text-xs font-black uppercase tracking-wider text-white"
      >
        {{ data.primary_button_text }} →
      </div>
    </div>
  </div>
</template>
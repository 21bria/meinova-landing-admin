<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()
</script>

<template>
  <div class="relative grid min-h-[360px] overflow-hidden rounded-xl bg-black text-white md:grid-cols-2">
    <div class="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:72px_72px]"></div>

    <div class="relative z-10 flex flex-col justify-center gap-6 p-10">
      <p class="text-[10px] font-black uppercase tracking-[0.45em] text-white">
        {{ data.eyebrow || "ABOUT US" }}
      </p>

      <h3 class="max-w-2xl text-[42px] font-light leading-[1.12] tracking-[-0.05em] md:text-[56px]">
        {{ data.title || "Building an integrated nickel ecosystem for the next generation of energy." }}
      </h3>
    </div>

    <div class="relative z-10 flex flex-col justify-center gap-8 p-10">
      <p class="max-w-xl text-lg font-semibold leading-8 text-white/60">
        {{ data.subtitle || "We are focused on delivering reliable nickel resources through advanced mining operations, digital integration, and sustainable practices." }}
      </p>

      <div
        v-if="data.primary_button_text"
        class="text-xs font-black uppercase tracking-[0.35em] text-cyan-400"
      >
        {{ data.primary_button_text }} »
      </div>
    </div>
  </div>
</template>
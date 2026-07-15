<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()
</script>
<template>
  <div
    class="relative grid min-h-[340px] overflow-hidden rounded-xl border border-white/10 bg-slate-950 text-white md:grid-cols-[1.05fr_0.95fr]"
  >
    <div
      class="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(16,185,129,0.20),transparent_34%)]"
    />

    <div class="relative z-10 grid place-items-center p-8">
      <div
        class="h-56 w-full max-w-md rounded-[2rem] border border-white/10 bg-zinc-900/60 shadow-[0_30px_80px_rgba(0,0,0,0.4)] backdrop-blur"
      >
        <div
          class="m-4 h-48 rounded-[1.5rem] bg-gradient-to-br from-emerald-400/20 via-white/5 to-cyan-400/10"
        />
      </div>
    </div>

    <div class="relative z-10 flex flex-col justify-center gap-4 p-8">
      <p
        class="text-[10px] font-black uppercase tracking-[0.35em] text-emerald-300"
      >
        {{ data.eyebrow || "Sustainability" }}
      </p>

      <h3
        class="max-w-xl text-4xl font-black leading-tight tracking-[-0.04em] text-white"
      >
        {{ data.title || "Visual-first storytelling for company pages." }}
      </h3>

      <p class="max-w-xl text-sm leading-7 text-zinc-300">
        {{
          data.subtitle ||
          "Use this layout when the image needs to become the first visual focus before the reader continues to the message."
        }}
      </p>

      <div
        v-if="data.primary_button_text"
        class="mt-2 w-fit rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground"
      >
        {{ data.primary_button_text }} →
      </div>
    </div>
  </div>
</template>
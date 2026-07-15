<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()
</script>

<template>
  <div class="relative overflow-hidden rounded-xl bg-black p-10 text-white">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(20,184,166,0.18),transparent_34%)]"></div>
    <div class="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:72px_72px]"></div>

    <div class="relative z-10 mx-auto grid max-w-4xl gap-6 text-center">
      <p class="text-[10px] font-black uppercase tracking-[0.35em] text-teal-300">
        {{ data.header?.eyebrow || "Statement" }}
      </p>

      <h3 class="text-4xl font-black tracking-[-0.04em]">
        {{ data.header?.title || "A clear message for leadership, vision, or sustainability." }}
      </h3>

      <p class="mx-auto max-w-3xl text-sm leading-7 text-white/60">
        {{ data.header?.description || "Use this section to highlight a statement, vision, principle, or leadership message." }}
      </p>

      <div class="rounded-[2rem] border border-white/10 bg-white/5 p-8 text-xl font-semibold leading-9 text-white/85 backdrop-blur">
        “{{ data.quote || "Sustainable growth is built through responsibility, transparency, and continuous improvement." }}”
      </div>
    </div>
  </div>
</template>
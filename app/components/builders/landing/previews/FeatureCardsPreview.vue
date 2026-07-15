<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()

const fallbackCards = [
  {
    icon: "🎯",
    title: "Strategic Focus",
    description:
      "Aligning people, processes, and objectives to achieve long-term success.",
  },
  {
    icon: "🤝",
    title: "Collaboration",
    description:
      "Creating value through teamwork, trust, and strong partnerships.",
  },
  {
    icon: "⚡",
    title: "Operational Excellence",
    description:
      "Delivering consistent performance through continuous improvement and innovation.",
  },
]
</script>

<template>
  <div class="relative overflow-hidden rounded-xl border bg-slate-950 p-8 text-white">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(34,197,94,0.18),transparent_34%)]"></div>

    <div class="relative z-10 grid gap-8">
      <div class="mx-auto max-w-3xl text-center">
        <p class="text-[10px] font-black uppercase tracking-[0.35em] text-emerald-400">
          {{ data.eyebrow || "Business Excellence" }}
        </p>

        <h3 class="mt-3 text-4xl font-black tracking-[-0.04em]">
         {{ data.title || "Building value through people, innovation, and expertise." }}
        </h3>

        <p class="mt-3 text-sm leading-7 text-white/60">
          {{ data.subtitle || "Highlight the services, capabilities, and strengths that support long-term business success." }}
        </p>
      </div>

      <div class="grid gap-4 md:grid-cols-3">
        <div
          v-for="(card, index) in (data.cards?.length ? data.cards : fallbackCards)"
          :key="index"
          class="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur"
        >
          <div class="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-black/30 text-xl">
            {{ card.icon || "✨" }}
          </div>

          <h4 class="mt-5 text-xl font-black">
            {{ card.title || "Feature Card" }}
          </h4>

          <p class="mt-3 text-sm leading-6 text-white/60">
            {{ card.description || "Describe the feature, program, or highlight." }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
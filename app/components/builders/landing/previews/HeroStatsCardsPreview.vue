<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()

const fallbackStats = [
  {
    label: "Years Experience",
    value: "15+",
    description: "Delivering consistent solutions and long-term value.",
  },
  {
    label: "Projects",
    value: "120+",
    description: "Successful projects delivered across industries.",
  },
  {
    label: "Team Members",
    value: "500+",
    description: "Dedicated professionals supporting operations.",
  },
  {
    label: "Regions",
    value: "12",
    description: "Serving clients and stakeholders across locations.",
  },
]

const fallbackCards = [
  {
    icon: "🚀",
    title: "Business Growth",
    description:
      "Supporting sustainable growth through strategy, execution, and continuous improvement.",
  },
  {
    icon: "🤝",
    title: "Strong Partnerships",
    description:
      "Building trusted relationships with clients, partners, and stakeholders.",
  },
  {
    icon: "💡",
    title: "Innovation",
    description:
      "Encouraging new ideas and technology to improve performance and efficiency.",
  },
]
</script>

<template>
  <div class="relative overflow-hidden rounded-xl bg-black p-10 text-white">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_75%_28%,rgba(34,197,94,0.18),transparent_32%)]"></div>
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_95%_65%,rgba(234,179,8,0.16),transparent_28%)]"></div>
    <div class="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:72px_72px]"></div>

    <div class="relative z-10 grid gap-10">
      <div class="grid gap-8 md:grid-cols-[0.95fr_1.05fr]">
        <div class="flex flex-col justify-center gap-5">
          <p class="text-[10px] font-black uppercase tracking-[0.35em] text-emerald-400">
            {{ data.eyebrow || "Business Excellence" }}
          </p>

          <h3 class="max-w-xl text-4xl font-black leading-tight tracking-[-0.04em] md:text-5xl">
            {{ data.title || "Building stronger businesses through people, innovation, and collaboration." }}
          </h3>

          <p class="max-w-xl text-sm leading-7 text-white/60">
            {{ data.subtitle || "Showcase your company vision, services, achievements, and business strengths with a modern landing section." }}
          </p>

          <div class="flex flex-wrap gap-3">
            <div
              v-if="data.primary_button_text"
              class="w-fit rounded-full border border-emerald-500 bg-emerald-500/15 px-5 py-2.5 text-xs font-bold text-emerald-300"
            >
              {{ data.primary_button_text }}
            </div>

            <div
              v-if="data.secondary_button_text"
              class="w-fit rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-xs font-bold text-white/70"
            >
              {{ data.secondary_button_text }}
            </div>
          </div>
        </div>

        <div class="rounded-[2rem] border border-white/10 bg-emerald-500/10 p-5 backdrop-blur">
          <div class="grid gap-4 md:grid-cols-2">
            <div
              v-for="(stat, index) in (data.stats?.length ? data.stats : fallbackStats)"
              :key="index"
              class="rounded-2xl border border-white/10 bg-black/30 p-5"
            >
              <p class="text-[10px] font-black uppercase tracking-[0.35em] text-white/45">
                {{ stat.label || "Metric" }}
              </p>

              <h4 class="mt-4 text-3xl font-black">
                {{ stat.value || "00" }}
              </h4>

              <p class="mt-3 text-xs leading-5 text-white/55">
                {{ stat.description || "Metric description goes here." }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="grid gap-4 md:grid-cols-3">
        <div
          v-for="(card, index) in (data.cards?.length ? data.cards : fallbackCards)"
          :key="index"
          class="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6"
        >
          <div class="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-black/40 text-lg">
            {{ card.icon || "✨" }}
          </div>

          <h4 class="mt-5 text-xl font-black">
            {{ card.title || "Feature Card" }}
          </h4>

          <p class="mt-3 text-sm leading-6 text-white/55">
            {{ card.description || "Describe the feature, program, or highlight." }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
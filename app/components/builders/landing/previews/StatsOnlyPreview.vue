<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()

const fallbackStats = [
  {
    label: "Operational Sites",
    value: "03",
    description: "Integrated mining and logistics operation areas.",
  },
  {
    label: "Programs",
    value: "12+",
    description: "Active sustainability and community programs.",
  },
  {
    label: "Monitoring",
    value: "24/7",
    description: "Continuous operational visibility.",
  },
  {
    label: "Performance",
    value: "98%",
    description: "Reliable monitoring and reporting readiness.",
  },
]
</script>

<template>
  <div
    class="relative overflow-hidden rounded-xl border bg-background p-8 text-foreground"
  >
    <div
      class="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(16,185,129,0.12),transparent_32%)]"
    />

    <div
      class="absolute inset-0 opacity-[0.25]
      bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),
      linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)]
      bg-[size:64px_64px]"
    />

    <div class="relative z-10 grid gap-8">
      <div class="max-w-3xl">
        <p
          class="text-[10px] font-black uppercase tracking-[0.35em] text-emerald-500"
        >
          {{ data.eyebrow || "Company Facts" }}
        </p>

        <h3
          class="mt-3 text-4xl font-black tracking-[-0.04em] text-foreground"
        >
          {{ data.title || "Operational highlights in numbers." }}
        </h3>

        <p
          class="mt-3 text-sm leading-7 text-muted-foreground"
        >
          {{
            data.subtitle ||
            "Use this layout to show company metrics, KPIs, ESG highlights, or operational facts."
          }}
        </p>
      </div>

      <div class="grid gap-4 md:grid-cols-4">
        <div
          v-for="(stat, index) in (data.stats?.length ? data.stats : fallbackStats)"
          :key="index"
          class="
            rounded-[1.5rem]
            border
            bg-card
            p-6
            text-card-foreground
            shadow-sm
          "
        >
          <p
            class="text-[10px] font-black uppercase tracking-[0.25em] text-emerald-500"
          >
            {{ stat.label || "Metric" }}
          </p>

          <h4
            class="mt-4 text-4xl font-black tracking-[-0.05em] text-card-foreground"
          >
            {{ stat.value || "00" }}
          </h4>

          <p
            class="mt-3 text-xs leading-5 text-muted-foreground"
          >
            {{ stat.description || "Metric description goes here." }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
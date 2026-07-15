<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()

const fallbackCards = [
  {
    eyebrow: "Environment",
    title: "Responsible Resource Management",
    description:
      "Managing mining activities with attention to land use, monitoring, rehabilitation, and compliance.",
  },
  {
    eyebrow: "Social",
    title: "Community & Workforce Engagement",
    description:
      "Supporting local engagement, workforce development, safety awareness, and positive relationships.",
  },
  {
    eyebrow: "Governance",
    title: "Transparent Operational Governance",
    description:
      "Strengthening accountability through structured reporting and disciplined decision-making.",
  },
]

const fallbackBlocks = [
  {
    title: "Operational Accountability",
    description:
      "We promote clear responsibility across mining, logistics, stockpile, quality, and reporting activities.",
  },
  {
    title: "Digital Visibility",
    description:
      "Integrated systems help improve visibility across production, ore movement, stockpile readiness, and operational performance.",
  },
  {
    title: "Long-Term Sustainability",
    description:
      "Our sustainability approach focuses on responsible mining practices, stakeholder trust, and continuous improvement.",
  },
]
</script>
<template>
  <div class="relative overflow-hidden rounded-xl border bg-background p-8 text-foreground">
    <div class="mx-auto grid max-w-6xl gap-8">
      <div class="grid gap-2">
        <p class="text-[10px] font-black uppercase tracking-[0.35em] text-emerald-500">
          {{ data.header?.eyebrow || "ESG" }}
        </p>

        <h3 class="max-w-3xl text-4xl font-black tracking-[-0.04em] text-foreground">
          {{ data.header?.title || "Our ESG Approach" }}
        </h3>

        <p class="max-w-3xl text-sm leading-7 text-muted-foreground">
          {{
            data.header?.description ||
            "Building sustainable operations through responsible management, stakeholder engagement, and transparent governance."
          }}
        </p>
      </div>

      <div class="grid gap-4 md:grid-cols-3">
        <div
          v-for="(card, index) in (data.cards?.length ? data.cards : fallbackCards)"
          :key="index"
          class="rounded-[1.5rem] border bg-card p-6 text-card-foreground shadow-sm"
        >
          <p class="text-[10px] font-black uppercase tracking-[0.35em] text-emerald-500">
            {{ card.eyebrow || "Focus" }}
          </p>

          <h4 class="mt-4 text-xl font-black leading-tight">
            {{ card.title || "Structured Focus Area" }}
          </h4>

          <p class="mt-4 text-sm leading-7 text-muted-foreground">
            {{
              card.description ||
              "Describe the key area, commitment, or pillar of this structured section."
            }}
          </p>
        </div>
      </div>

      <div class="grid gap-5">
        <h4 class="text-2xl font-black text-foreground">
          {{ data.header?.title ? "Key Approach" : "Our ESG Approach" }}
        </h4>

        <div
          v-for="(block, index) in (data.blocks?.length ? data.blocks : fallbackBlocks)"
          :key="index"
          class="border-l-2 border-emerald-400 pl-5"
        >
          <h5 class="text-lg font-black text-foreground">
            {{ block.title || "Content Block" }}
          </h5>

          <p class="mt-2 text-sm leading-7 text-muted-foreground">
            {{
              block.description ||
              "Add supporting explanation for this content block."
            }}
          </p>
        </div>
      </div>

      <div
        v-if="data.quote"
        class="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-6 text-sm font-semibold leading-7 text-emerald-700 dark:text-emerald-300"
      >
        “{{ data.quote }}”
      </div>
    </div>
  </div>
</template>
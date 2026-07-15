<script setup lang="ts">
const props = defineProps<{
  data: Record<string, any>
}>()

const fallbackMembers = [
  {
    photo: "",
    name: "Executive Name",
    position: "President Director",
    description:
      "Providing leadership and strategic oversight to support responsible and sustainable business growth.",
    email: "",
    linkedin: "",
  },
  {
    photo: "",
    name: "Executive Name",
    position: "Director",
    description:
      "Strengthening governance, operational discipline, and long-term organizational performance.",
    email: "",
    linkedin: "",
  },
]

const members = computed(() => {
  return Array.isArray(props.data.members) && props.data.members.length
    ? props.data.members
    : fallbackMembers
})
</script>

<template>
  <section class="relative overflow-hidden rounded-xl border bg-background p-8 text-foreground">
    <div
      class="absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(16,185,129,0.12),transparent_32%)]"
    />

    <div class="relative z-10 grid gap-8">
      <div>
        <p class="text-[10px] font-black uppercase tracking-[0.35em] text-emerald-500">
          {{ data.eyebrow || "Executive Team" }}
        </p>

        <h3 class="mt-3 max-w-3xl text-4xl font-black tracking-[-0.04em] text-foreground">
          {{ data.title || "Experienced leadership for sustainable growth." }}
        </h3>

        <p
          v-if="data.subtitle"
          class="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground"
        >
          {{ data.subtitle }}
        </p>
      </div>

      <div class="grid gap-5 md:grid-cols-2">
        <div
          v-for="(member, index) in members"
          :key="index"
          class="grid overflow-hidden rounded-[1.5rem] border bg-card text-card-foreground shadow-sm md:grid-cols-[180px_1fr]"
        >
          <div class="min-h-[240px] bg-muted">
            <img
              v-if="member.photo"
              :src="member.photo"
              class="h-full w-full object-cover object-center"
            />

            <div
              v-else
              class="grid h-full place-items-center text-xs text-muted-foreground"
            >
              Photo
            </div>
          </div>

          <div class="flex flex-col justify-center gap-4 p-6">
            <p class="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500">
              {{ member.position || "Position" }}
            </p>

            <h4 class="text-2xl font-black leading-tight">
              {{ member.name || "Full Name" }}
            </h4>

            <p class="text-sm leading-7 text-muted-foreground">
              {{ member.description || "Executive profile description goes here." }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
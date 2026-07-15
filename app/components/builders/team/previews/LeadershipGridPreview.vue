<script setup lang="ts">
const props = defineProps<{
  data: Record<string, any>
}>()

const fallbackMembers = [
  {
    photo: "",
    name: "Executive Name",
    position: "Chief Executive Officer",
    description:
      "Responsible for leading strategic direction, operational excellence, and long-term company growth.",
    email: "",
    linkedin: "",
  },
  {
    photo: "",
    name: "Executive Name",
    position: "Operations Director",
    description:
      "Oversees operational performance, coordination, and continuous improvement across business units.",
    email: "",
    linkedin: "",
  },
  {
    photo: "",
    name: "Executive Name",
    position: "Finance Director",
    description:
      "Leads financial governance, business planning, and sustainable corporate performance.",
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
      class="absolute inset-0 opacity-[0.22] bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:72px_72px]"
    />

    <div class="relative z-10 grid gap-8">
      <div class="mx-auto max-w-3xl text-center">
        <p class="text-[10px] font-black uppercase tracking-[0.35em] text-emerald-500">
          {{ data.eyebrow || "Leadership" }}
        </p>

        <h3 class="mt-3 text-4xl font-black leading-tight tracking-[-0.04em] text-foreground">
          {{ data.title || "Meet Our Leadership Team" }}
        </h3>

        <p
          v-if="data.subtitle"
          class="mx-auto mt-3 max-w-2xl text-sm leading-7 text-muted-foreground"
        >
          {{ data.subtitle }}
        </p>
      </div>

      <div class="grid gap-5 md:grid-cols-3">
        <div
          v-for="(member, index) in members"
          :key="index"
          class="overflow-hidden rounded-[1.5rem] border bg-card text-card-foreground shadow-sm"
        >
          <div class="aspect-[4/5] bg-muted">
            <img
              v-if="member.photo"
              :src="member.photo"
              class="h-full w-full object-cover object-center"
            />

            <div
              v-else
              class="grid h-full place-items-center text-sm text-muted-foreground"
            >
              Team Photo
            </div>
          </div>

          <div class="grid gap-3 p-5">
            <div>
              <h4 class="text-xl font-black">
                {{ member.name || "Full Name" }}
              </h4>

              <p class="mt-1 text-xs font-bold uppercase tracking-[0.22em] text-emerald-500">
                {{ member.position || "Position" }}
              </p>
            </div>

            <p class="text-sm leading-7 text-muted-foreground">
              {{
                member.description ||
                "Short leadership profile or role description goes here."
              }}
            </p>

            <div class="flex flex-wrap gap-2">
              <a
                v-if="member.email"
                :href="`mailto:${member.email}`"
                class="rounded-full border px-3 py-1 text-[11px] font-bold"
              >
                Email
              </a>

              <a
                v-if="member.linkedin"
                :href="member.linkedin"
                target="_blank"
                class="rounded-full border px-3 py-1 text-[11px] font-bold"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
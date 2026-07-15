<script setup lang="ts">
const props = defineProps<{
  data: Record<string, any>
}>()

const fallbackMembers = [
  {
    photo: "",
    name: "Chief Executive Officer",
    position: "CEO",
    description: "Organization leader",
    email: "",
    linkedin: "",
  },
  {
    photo: "",
    name: "Operations Director",
    position: "Operations",
    description: "Operational leadership",
    email: "",
    linkedin: "",
  },
  {
    photo: "",
    name: "Finance Director",
    position: "Finance",
    description: "Financial governance",
    email: "",
    linkedin: "",
  },
  {
    photo: "",
    name: "HR Manager",
    position: "HR & GA",
    description: "People operations",
    email: "",
    linkedin: "",
  },
]

const members = computed(() => {
  return Array.isArray(props.data.members) && props.data.members.length
    ? props.data.members
    : fallbackMembers
})

const topMember = computed(() => members.value[0])
const secondRow = computed(() => members.value.slice(1, 3))
const thirdRow = computed(() => members.value.slice(3))
</script>

<template>
  <section class="relative overflow-hidden rounded-xl border bg-background p-8 text-foreground">
    <div
      class="absolute inset-0 opacity-[0.2] bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:72px_72px]"
    />

    <div class="relative z-10 grid gap-8">
      <div class="mx-auto max-w-3xl text-center">
        <p class="text-[10px] font-black uppercase tracking-[0.35em] text-blue-500">
          {{ data.eyebrow || "Organization" }}
        </p>

        <h3 class="mt-3 text-4xl font-black tracking-[-0.04em] text-foreground">
          {{ data.title || "Organization Structure" }}
        </h3>

        <p
          v-if="data.subtitle"
          class="mx-auto mt-3 max-w-2xl text-sm leading-7 text-muted-foreground"
        >
          {{ data.subtitle }}
        </p>
      </div>

      <div class="grid justify-items-center gap-6">
        <div
          v-if="topMember"
          class="w-full max-w-sm rounded-[1.5rem] border bg-card p-5 text-center text-card-foreground shadow-sm"
        >
          <div class="mx-auto h-20 w-20 overflow-hidden rounded-full border bg-muted">
            <img
              v-if="topMember.photo"
              :src="topMember.photo"
              class="h-full w-full object-cover"
            />

            <div
              v-else
              class="grid h-full place-items-center text-xs text-muted-foreground"
            >
              CEO
            </div>
          </div>

          <h4 class="mt-4 font-black">
            {{ topMember.name || "Top Leader" }}
          </h4>

          <p class="text-xs font-bold uppercase tracking-[0.25em] text-blue-500">
            {{ topMember.position || "Position" }}
          </p>
        </div>

        <div class="h-8 w-px bg-border" />

        <div class="grid w-full max-w-3xl gap-4 md:grid-cols-2">
          <div
            v-for="(member, index) in secondRow"
            :key="index"
            class="rounded-[1.3rem] border bg-card p-5 text-center text-card-foreground"
          >
            <h4 class="font-black">
              {{ member.name || "Leader" }}
            </h4>

            <p class="mt-1 text-xs font-bold uppercase tracking-[0.25em] text-blue-500">
              {{ member.position || "Position" }}
            </p>
          </div>
        </div>

        <div
          v-if="thirdRow.length"
          class="grid w-full gap-4 md:grid-cols-3"
        >
          <div
            v-for="(member, index) in thirdRow"
            :key="index"
            class="rounded-[1.2rem] border bg-card p-4 text-center text-card-foreground"
          >
            <h4 class="font-black">
              {{ member.name || "Member" }}
            </h4>

            <p class="mt-1 text-xs text-muted-foreground">
              {{ member.position || "Position" }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
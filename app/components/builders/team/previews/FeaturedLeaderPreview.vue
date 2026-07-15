<script setup lang="ts">
const props = defineProps<{
  data: Record<string, any>
}>()

const fallbackMember = {
  photo: "",
  name: "Leader Name",
  position: "Chief Executive Officer",
  description:
    "Leadership is about building trust, creating direction, and ensuring the organization grows responsibly with long-term value.",
  email: "",
  linkedin: "",
}

const leader = computed(() => {
  const members = Array.isArray(props.data.members) ? props.data.members : []
  return members[0] ?? fallbackMember
})
</script>

<template>
  <section class="relative grid overflow-hidden rounded-xl border bg-background text-foreground md:grid-cols-[0.9fr_1.1fr]">
    <div class="min-h-[420px] bg-muted">
      <img
        v-if="leader.photo"
        :src="leader.photo"
        class="h-full w-full object-cover object-center"
      />

      <div
        v-else
        class="grid h-full min-h-[420px] place-items-center text-sm text-muted-foreground"
      >
        Featured Leader Photo
      </div>
    </div>

    <div class="flex flex-col justify-center gap-5 p-8 md:p-10">
      <p class="text-[10px] font-black uppercase tracking-[0.35em] text-teal-500">
        {{ data.eyebrow || "Leadership Message" }}
      </p>

      <h3 class="max-w-xl text-4xl font-black leading-tight tracking-[-0.04em] text-foreground">
        {{ data.title || "A message from our leadership." }}
      </h3>

      <blockquote class="text-xl font-semibold leading-9 text-muted-foreground">
        “{{ leader.description || "Leadership message goes here." }}”
      </blockquote>

      <div>
        <p class="text-xl font-black">
          {{ leader.name || "Leader Name" }}
        </p>

        <p class="text-sm text-muted-foreground">
          {{ leader.position || "Position" }}
        </p>
      </div>

      <div class="flex flex-wrap gap-2">
        <a
          v-if="leader.email"
          :href="`mailto:${leader.email}`"
          class="rounded-full border px-4 py-2 text-xs font-bold"
        >
          Email
        </a>

        <a
          v-if="leader.linkedin"
          :href="leader.linkedin"
          target="_blank"
          class="rounded-full border px-4 py-2 text-xs font-bold"
        >
          LinkedIn
        </a>
      </div>
    </div>
  </section>
</template>
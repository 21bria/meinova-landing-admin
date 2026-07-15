<script setup lang="ts">
const props = defineProps<{ data: Record<string, any> }>()

const fallbackProjects = [
  {
    name: "Pulau Gebe",
    location: "Maluku Utara, Indonesia",
    category: "Mining",
    status: "Active Site",
    description: "Integrated nickel operation area.",
    image: "",
  },
  {
    name: "Konawe Industrial Area",
    location: "Sulawesi Tenggara, Indonesia",
    category: "Industrial",
    status: "Development",
    description: "Downstream support and processing ecosystem.",
    image: "",
  },
  {
    name: "Halmahera Growth Area",
    location: "North Maluku, Indonesia",
    category: "Growth",
    status: "Planning",
    description: "Strategic future operation expansion.",
    image: "",
  },
]

const projects = computed(() =>
  Array.isArray(props.data.projects) && props.data.projects.length
    ? props.data.projects
    : fallbackProjects
)
</script>

<template>
  <div class="relative overflow-hidden rounded-xl bg-slate-950 p-8 text-white">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_85%_25%,rgba(20,184,166,0.18),transparent_34%)]"></div>

    <div class="relative z-10 grid gap-8">
      <div class="mx-auto max-w-3xl text-center">
        <p class="text-[10px] font-black uppercase tracking-[0.35em] text-teal-300">
          {{ data.eyebrow || "Project Showcase" }}
        </p>

        <h3 class="mt-3 text-4xl font-black tracking-[-0.04em]">
          {{ data.title || "Strategic projects and operational capabilities." }}
        </h3>

        <p class="mt-3 text-sm leading-7 text-white/60">
          {{ data.subtitle || "Use this layout to show image-supported projects, sites, or portfolio items." }}
        </p>
      </div>

      <div class="grid gap-4 md:grid-cols-3">
        <div
          v-for="(project, index) in projects"
          :key="index"
          class="overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/5"
        >
          <div class="aspect-[8/5] bg-white/5">
            <img
              v-if="project.image"
              :src="project.image"
              class="h-full w-full object-cover"
            />

            <div v-else class="grid h-full place-items-center text-xs text-white/35">
              Project Image
            </div>
          </div>

          <div class="p-5">
            <p class="text-[10px] font-black uppercase tracking-[0.3em] text-teal-300">
              {{ project.category || "Project" }}
            </p>

            <h4 class="mt-3 text-xl font-black">
              {{ project.name || "Project Name" }}
            </h4>

            <p class="mt-2 text-sm text-white/50">
              {{ project.location || "Location" }}
            </p>

            <p class="mt-4 text-sm leading-6 text-white/60">
              {{ project.description || "Project description goes here." }}
            </p>

            <div class="mt-5 w-fit rounded-full border border-white/10 px-3 py-1 text-[11px] font-bold text-white/70">
              {{ project.status || "Active" }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
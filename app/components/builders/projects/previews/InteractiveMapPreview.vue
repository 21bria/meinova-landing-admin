<script setup lang="ts">
const props = defineProps<{ data: Record<string, any> }>()

const fallbackProjects = [
  {
    name: "Pulau Gebe",
    label: "Pulau Gebe Project",
    location: "Maluku Utara, Indonesia",
    description: "Integrated nickel operation area.",
    status: "Active Site",
    category: "Mining",
    x: 72,
    y: 35,
  },
  {
    name: "Konawe",
    label: "Konawe Industrial Area",
    location: "Sulawesi Tenggara, Indonesia",
    description: "Downstream support area.",
    status: "Development",
    category: "Industrial",
    x: 62,
    y: 58,
  },
]

const projects = computed(() =>
  Array.isArray(props.data.projects) && props.data.projects.length
    ? props.data.projects
    : fallbackProjects
)

const activeIndex = ref(0)
const activeProject = computed(() => projects.value[activeIndex.value] ?? projects.value[0])
</script>

<template>
  <div class="relative overflow-hidden rounded-xl bg-black p-8 text-white">
    <div class="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:72px_72px]"></div>

    <div class="relative z-10 grid gap-8 md:grid-cols-[1fr_360px]">
      <div class="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/5">
        <img
          v-if="data.map_image"
          :src="data.map_image"
          class="absolute inset-0 h-full w-full object-contain p-8 opacity-70"
        />

        <button
          v-for="(project, index) in projects"
          :key="index"
          type="button"
          class="absolute"
          :style="{
            left: `${project.x ?? 50}%`,
            top: `${project.y ?? 50}%`,
          }"
          @click="activeIndex = Number(index)"
        >
          <span
            class="block h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_30px_rgba(45,212,191,0.8)]"
            :class="Number(index) === activeIndex ? 'bg-teal-300' : 'bg-amber-400'"
          ></span>
        </button>
      </div>

      <div class="grid content-center gap-5">
        <div>
          <p class="text-[10px] font-black uppercase tracking-[0.35em] text-teal-300">
            {{ data.eyebrow || "Interactive Map" }}
          </p>

          <h3 class="mt-3 text-3xl font-black tracking-[-0.04em]">
            {{ data.title || "Explore our project locations." }}
          </h3>

          <p class="mt-3 text-sm leading-7 text-white/60">
            {{ data.subtitle || "Click a project marker to preview its details." }}
          </p>
        </div>

        <div class="rounded-2xl border border-white/10 bg-white/5 p-5">
          <p class="text-[10px] font-black uppercase tracking-[0.3em] text-teal-300">
            {{ activeProject.status || "Active Site" }}
          </p>

          <h4 class="mt-3 text-xl font-black">
            {{ activeProject.label || activeProject.name || "Project Name" }}
          </h4>

          <p class="mt-2 text-sm text-white/50">
            {{ activeProject.location || "Location" }}
          </p>

          <p class="mt-4 text-sm leading-6 text-white/60">
            {{ activeProject.description || "Project description goes here." }}
          </p>

          <div class="mt-5 w-fit rounded-full border border-white/10 px-3 py-1 text-[11px] font-bold text-white/70">
            {{ activeProject.category || "Project" }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
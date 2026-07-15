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
]

const projects = computed(() =>
  Array.isArray(props.data.projects) && props.data.projects.length
    ? props.data.projects
    : fallbackProjects
)

const activeProject = computed(() => projects.value[0])
</script>

<template>
  <div class="relative overflow-hidden rounded-xl bg-black p-8 text-white">
    <div class="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:72px_72px]"></div>
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(234,179,8,0.16),transparent_32%)]"></div>

    <div class="relative z-10 grid gap-8">
      <div class="mx-auto max-w-3xl text-center">
        <p class="text-[10px] font-black uppercase tracking-[0.35em] text-amber-400">
          {{ data.eyebrow || "Project Location" }}
        </p>

        <h3 class="mt-3 text-4xl font-black tracking-[-0.04em]">
          {{ data.title || "Strategic project locations across Indonesia." }}
        </h3>

        <p class="mt-3 text-sm leading-7 text-white/60">
          {{ data.subtitle || "Integrated project locations supporting long-term operations and business growth." }}
        </p>
      </div>

      <div class="relative min-h-[360px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/5">
        <img
          v-if="data.map_image"
          :src="data.map_image"
          class="absolute inset-0 h-full w-full object-contain p-8 opacity-70"
        />

        <div
          v-for="(project, index) in projects"
          :key="index"
          class="absolute"
          :style="{
            left: `${project.x ?? 50}%`,
            top: `${project.y ?? 50}%`,
          }"
        >
          <div class="-translate-x-1/2 -translate-y-1/2">
            <div class="h-4 w-4 rounded-full bg-amber-400 shadow-[0_0_30px_rgba(251,191,36,0.8)]"></div>
          </div>
        </div>

        <div class="absolute bottom-6 left-6 max-w-sm rounded-2xl border border-white/10 bg-black/70 p-5 backdrop-blur">
          <p class="text-[10px] font-black uppercase tracking-[0.3em] text-amber-400">
            {{ activeProject.status || "Active Site" }}
          </p>

          <h4 class="mt-3 text-xl font-black">
            {{ activeProject.label || activeProject.name || "Project Name" }}
          </h4>

          <p class="mt-2 text-sm text-white/55">
            {{ activeProject.location || "Project Location" }}
          </p>

          <p class="mt-3 text-sm leading-6 text-white/60">
            {{ activeProject.description || "Project description goes here." }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
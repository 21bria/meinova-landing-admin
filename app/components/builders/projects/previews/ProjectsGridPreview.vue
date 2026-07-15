<script setup lang="ts">
const props = defineProps<{ data: Record<string, any> }>()

const fallbackProjects = [
  {
    name: "Pulau Gebe",
    location: "Maluku Utara",
    category: "Mining",
    status: "Active",
    description: "Integrated nickel operation area.",
  },
  {
    name: "Konawe",
    location: "Sulawesi Tenggara",
    category: "Industrial",
    status: "Development",
    description: "Strategic downstream support area.",
  },
  {
    name: "Halmahera",
    location: "North Maluku",
    category: "Operation",
    status: "Planning",
    description: "Future growth location.",
  },
]

const projects = computed(() =>
  Array.isArray(props.data.projects) && props.data.projects.length
    ? props.data.projects
    : fallbackProjects
)
</script>
<template>
  <div
    class="relative overflow-hidden rounded-xl border bg-background p-8 text-foreground"
  >
    <div
      class="absolute inset-0 opacity-[0.25]
      bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),
      linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)]
      bg-[size:64px_64px]"
    />

    <div class="relative z-10 grid gap-8">
      <div>
        <p
          class="text-[10px] font-black uppercase tracking-[0.35em] text-emerald-500"
        >
          {{ data.eyebrow || "Projects" }}
        </p>

        <h3
          class="mt-3 max-w-3xl text-4xl font-black tracking-[-0.04em] text-foreground"
        >
          {{ data.title || "Project portfolio and operational presence." }}
        </h3>

        <p
          class="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground"
        >
          {{
            data.subtitle ||
            "Showcase projects, operations, branches, or regional presence in a clean grid layout."
          }}
        </p>
      </div>

      <div class="grid gap-4 md:grid-cols-3">
        <div
          v-for="(project, index) in projects"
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
            class="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500"
          >
            {{ project.category || "Project" }}
          </p>

          <h4
            class="mt-4 text-xl font-black text-card-foreground"
          >
            {{ project.name || "Project Name" }}
          </h4>

          <p
            class="mt-2 text-sm text-muted-foreground"
          >
            {{ project.location || "Location" }}
          </p>

          <p
            class="mt-4 text-sm leading-7 text-muted-foreground"
          >
            {{ project.description || "Project description goes here." }}
          </p>

          <div
            class="
              mt-5
              w-fit
              rounded-full
              border
              border-emerald-500/20
              bg-emerald-500/10
              px-3
              py-1
              text-[11px]
              font-bold
              text-emerald-600
              dark:text-emerald-400
            "
          >
            {{ project.status || "Active" }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
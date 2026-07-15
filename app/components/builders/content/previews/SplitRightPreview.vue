<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()
</script>

<template>
  <div
    class="relative grid min-h-[340px] overflow-hidden rounded-xl border bg-background text-foreground md:grid-cols-[0.95fr_1.05fr]"
  >
    <div
      class="absolute inset-0 bg-[radial-gradient(circle_at_85%_35%,rgba(59,130,246,0.10),transparent_35%)]"
    />

    <div
      class="absolute inset-0 opacity-[0.25]
      bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),
      linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)]
      bg-[size:64px_64px]"
    />

    <div class="relative z-10 flex flex-col justify-center gap-4 p-8">
      <p
        class="text-[10px] font-black uppercase tracking-[0.35em] text-blue-600"
      >
        {{ data.eyebrow || "About Us" }}
      </p>

      <h3
        class="max-w-xl text-4xl font-black leading-tight tracking-[-0.04em] text-foreground"
      >
        {{ data.title || "Building a stronger company profile section." }}
      </h3>

      <p
        class="max-w-xl text-sm leading-7 text-muted-foreground"
      >
        {{
          data.subtitle ||
          "Use this section to explain your company, business focus, sustainability story, or operational strengths."
        }}
      </p>

      <div
        v-if="data.primary_button_text"
        class="mt-2 w-fit rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground"
      >
        {{ data.primary_button_text }} →
      </div>
    </div>

    <div class="relative z-10 grid place-items-center p-8">
      <div
        class="
          h-56
          w-full
          max-w-md
          rounded-[2rem]
          border
          bg-gradient-to-br
          from-blue-500/10
          via-background
          to-cyan-400/10
          shadow-sm
        "
      />
    </div>
  </div>
</template>
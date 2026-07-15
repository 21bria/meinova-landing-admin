<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()
</script>

<template>
  <div class="relative overflow-hidden rounded-xl border bg-background p-8 text-center text-foreground">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.12),transparent_35%)]" />

    <div
      class="absolute inset-0 opacity-[0.25] bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:64px_64px]" />

    <div class="relative mx-auto grid max-w-3xl gap-4">
      <div
        class="mx-auto rounded-full border bg-card px-4 py-1 text-[10px] font-bold uppercase tracking-[0.3em] text-blue-600 shadow-sm">
        {{ data.eyebrow || "MEINOVA BUILDER" }}
      </div>

      <h3 class="mx-auto max-w-2xl text-4xl font-black leading-tight tracking-[-0.04em] text-foreground">
        {{ data.title || "Launch Your Website Faster" }}
      </h3>

      <p class="mx-auto max-w-xl text-sm leading-6 text-muted-foreground">
        {{
          data.subtitle ||
          "Design pages visually, choose layouts, and publish professional websites for every tenant."
        }}
      </p>

      <div class="flex justify-center gap-2">
        <div class="rounded-full bg-primary px-5 py-2.5 text-[11px] font-bold text-primary-foreground">
          {{ data.primary_button_text || "Start Now" }} →
        </div>

        <div class="rounded-full border bg-background px-5 py-2.5 text-[11px] font-bold text-foreground">
          {{ data.secondary_button_text || "View Demo" }}
        </div>
      </div>

      <div
        class="mx-auto mt-4 w-full max-w-2xl overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm">
        <div class="flex items-center gap-1 border-b bg-muted px-4 py-3">
          <span class="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span class="h-2.5 w-2.5 rounded-full bg-yellow-400" />
          <span class="h-2.5 w-2.5 rounded-full bg-green-400" />
        </div>

        <div class="grid gap-3 p-4 md:grid-cols-3">
          <div class="h-20 rounded-xl bg-blue-500/10" />
          <div class="h-20 rounded-xl bg-cyan-500/10" />
          <div class="h-20 rounded-xl bg-foreground/10" />
        </div>
      </div>

      <div class="mt-3 flex flex-wrap justify-center gap-2">
        <span class="rounded-full border bg-card px-3 py-1 text-[10px] text-muted-foreground">
          Corporate
        </span>

        <span class="rounded-full border bg-card px-3 py-1 text-[10px] text-muted-foreground">
          SaaS
        </span>

        <span class="rounded-full border bg-card px-3 py-1 text-[10px] text-muted-foreground">
          AI Ready
        </span>

        <span class="rounded-full border bg-card px-3 py-1 text-[10px] text-muted-foreground">
          Multi Tenant
        </span>
      </div>
    </div>
  </div>
</template>
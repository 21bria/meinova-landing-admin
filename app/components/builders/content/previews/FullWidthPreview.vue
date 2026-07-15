<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()
</script>
<template>
  <div
    class="relative overflow-hidden rounded-xl border bg-muted/40 p-8 text-foreground"
  >
    <div class="grid gap-4">
      <p
        class="text-[10px] font-black uppercase tracking-[0.35em] text-muted-foreground"
      >
        {{ data.eyebrow || "Company Statement" }}
      </p>

      <h3
        class="max-w-4xl text-4xl font-black leading-tight tracking-[-0.04em] text-foreground"
      >
        {{
          data.title ||
          "Full width content for detailed information and editorial sections."
        }}
      </h3>

      <p
        class="max-w-5xl text-sm leading-7 text-muted-foreground"
      >
        {{
          data.subtitle ||
          "Use this layout for long company descriptions, policy explanations, ESG statements, or detailed page content that needs more horizontal reading space."
        }}
      </p>

      <div
        v-if="data.primary_button_text"
        class="
          mt-2
          w-fit
          rounded-full
          border
          bg-background
          px-5
          py-2.5
          text-xs
          font-bold
          text-foreground
        "
      >
        {{ data.primary_button_text }} →
      </div>
    </div>
  </div>
</template>
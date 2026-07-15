<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()
</script>

<template>
  <div
    class="relative overflow-hidden rounded-xl border-l-4 border-emerald-500 bg-emerald-500/10 p-8 text-foreground"
  >
    <div class="grid gap-5">
      <p
        class="text-[10px] font-black uppercase tracking-[0.35em] text-emerald-600 dark:text-emerald-400"
      >
        {{ data.eyebrow || "Commitment" }}
      </p>

      <blockquote
        class="max-w-5xl text-3xl font-black leading-tight tracking-[-0.04em] text-foreground"
      >
        “{{
          data.quote ||
          "Sustainable growth is built through responsibility, transparency, and continuous improvement."
        }}”
      </blockquote>

      <div>
        <p class="font-black text-foreground">
          {{ data.author_name || "Company Commitment" }}
        </p>

        <p
          v-if="data.author_position"
          class="text-sm text-emerald-700/70 dark:text-emerald-300/70"
        >
          {{ data.author_position }}
        </p>
      </div>
    </div>
  </div>
</template>
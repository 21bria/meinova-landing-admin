<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()
</script>

<template>
  <div class="relative overflow-hidden rounded-xl border bg-background px-8 py-14 text-center text-foreground">
    <div class="absolute inset-x-10 top-0 h-40 rounded-full bg-teal-500/10 blur-3xl" />

    <div class="relative z-10 mx-auto grid max-w-4xl gap-6">
      <p class="text-[10px] font-black uppercase tracking-[0.35em] text-teal-500">
        {{ data.eyebrow || "Statement" }}
      </p>

      <blockquote class="text-4xl font-black leading-tight tracking-[-0.04em] text-foreground md:text-5xl">
        “{{
          data.quote ||
          "A clear statement that communicates purpose, direction, and long-term commitment."
        }}”
      </blockquote>

      <div>
        <p class="font-black text-foreground">
          {{ data.author_name || "Company Statement" }}
        </p>

        <p v-if="data.author_position" class="text-sm text-muted-foreground">
          {{ data.author_position }}
        </p>
      </div>
    </div>
  </div>
</template>
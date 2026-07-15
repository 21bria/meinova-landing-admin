<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()
</script>

<template>
  <div class="relative grid overflow-hidden rounded-xl border bg-background text-foreground md:grid-cols-[0.9fr_1.1fr]">
    <div class="min-h-[360px] overflow-hidden bg-muted">
      <img v-if="data.photo" :src="data.photo" class="h-full w-full object-cover object-center" />

      <div v-else class="grid h-full min-h-[360px] place-items-center text-sm text-muted-foreground">
        Quote Image
      </div>
    </div>

    <div class="flex flex-col justify-center gap-5 p-8">
      <p class="text-[10px] font-black uppercase tracking-[0.35em] text-teal-500">
        {{ data.eyebrow || "Message" }}
      </p>

      <blockquote class="text-3xl font-black leading-tight tracking-[-0.04em] text-foreground md:text-4xl">
        “{{
          data.quote ||
          "Leadership is about building trust, guiding direction, and creating sustainable value for the future."
        }}”
      </blockquote>

      <div>
        <p class="font-black text-foreground">
          {{ data.author_name || "Author Name" }}
        </p>

        <p class="text-sm text-muted-foreground">
          {{ data.author_position || "Author Position" }}
        </p>
      </div>

      <div v-if="data.primary_button_text"
        class="w-fit rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground">
        {{ data.primary_button_text }} →
      </div>
    </div>
  </div>
</template>
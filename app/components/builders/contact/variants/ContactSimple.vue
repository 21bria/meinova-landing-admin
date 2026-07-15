<script setup lang="ts">
defineProps<{
  data: Record<string, any>
}>()
</script>

<template>
  <section class="rounded-2xl bg-background p-6 text-center">
    <p v-if="data.eyebrow" class="text-xs font-semibold uppercase tracking-widest text-primary">
      {{ data.eyebrow }}
    </p>

    <h2 class="mt-2 text-2xl font-bold">
      {{ data.title || "Get In Touch" }}
    </h2>

    <p class="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">
      {{ data.subtitle || "We are ready to support your business." }}
    </p>

    <div class="mt-6 flex flex-wrap justify-center gap-3 text-sm">
      <span v-if="data.phone" class="rounded-full border px-4 py-2">
        {{ data.phone }}
      </span>

      <span v-if="data.email" class="rounded-full border px-4 py-2">
        {{ data.email }}
      </span>

      <span v-if="data.whatsapp" class="rounded-full border px-4 py-2">
        {{ data.whatsapp }}
      </span>
    </div>

    <p v-if="data.address" class="mx-auto mt-5 max-w-xl text-sm text-muted-foreground">
      {{ data.address }}
    </p>
  </section>
</template>
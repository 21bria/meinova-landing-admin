<script setup lang="ts">
defineProps<{
  data: Record<string, any>
}>()
</script>

<template>
  <footer class="rounded-2xl border bg-background p-8 text-center">
    <h3 class="text-lg font-bold">
      {{ data.company_name || "Company Name" }}
    </h3>

    <p class="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
      {{ data.tagline || "Building sustainable growth." }}
    </p>

    <div class="mt-5 flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
      <span v-if="data.phone">{{ data.phone }}</span>
      <span v-if="data.email">{{ data.email }}</span>
    </div>

    <p class="mt-6 text-xs text-muted-foreground">
      {{ data.copyright || "© 2026 Company Name. All rights reserved." }}
    </p>
  </footer>
</template>
<script setup lang="ts">
defineProps<{
  data: Record<string, any>
}>()
</script>

<template>
  <section class="rounded-2xl bg-background p-6">
    <div class="mx-auto max-w-3xl text-center">
      <p v-if="data.eyebrow" class="text-xs font-semibold uppercase tracking-widest text-primary">
        {{ data.eyebrow }}
      </p>

      <h2 class="mt-2 text-2xl font-bold">
        {{ data.title || "Contact Information" }}
      </h2>

      <p class="mt-3 text-sm text-muted-foreground">
        {{ data.subtitle || "Reach out to us through the contact details below." }}
      </p>
    </div>

    <div class="mt-6 grid gap-4 md:grid-cols-3">
      <div v-if="data.phone" class="rounded-2xl border p-5 text-center">
        <p class="text-sm font-semibold">Phone</p>
        <p class="mt-2 text-sm text-muted-foreground">{{ data.phone }}</p>
      </div>

      <div v-if="data.email" class="rounded-2xl border p-5 text-center">
        <p class="text-sm font-semibold">Email</p>
        <p class="mt-2 text-sm text-muted-foreground">{{ data.email }}</p>
      </div>

      <div v-if="data.address" class="rounded-2xl border p-5 text-center">
        <p class="text-sm font-semibold">Address</p>
        <p class="mt-2 text-sm text-muted-foreground">{{ data.address }}</p>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
import { MapPin } from "lucide-vue-next"

defineProps<{
  data: Record<string, any>
}>()

</script>

<template>
  <section class="overflow-hidden rounded-2xl bg-background">
  <div
  v-if="data.show_map ?? true"
  class="h-72 overflow-hidden rounded-xl border bg-muted/30"
>
  <iframe
    v-if="data.map_url?.includes('/maps/embed')"
    :src="data.map_url"
    class="h-full w-full border-0"
    loading="lazy"
    allowfullscreen
    referrerpolicy="no-referrer-when-downgrade"
  />

  <div
    v-else
    class="flex h-full items-center justify-center"
  >
    <div class="max-w-sm text-center">
      <MapPin class="mx-auto mb-4 h-12 w-12 text-primary" />

      <h3 class="font-semibold">
        {{ data.location_name || "Company Location" }}
      </h3>

      <p class="mt-2 text-sm text-muted-foreground">
        Use Google Maps embed URL to display the map preview.
      </p>

      <Button
        v-if="data.map_url"
        as-child
        class="mt-4"
      >
        <a
          :href="data.map_url"
          target="_blank"
          rel="noopener noreferrer"
        >
          View on Google Maps
        </a>
      </Button>
    </div>
  </div>
</div>
    <div class="grid gap-6 p-6 md:grid-cols-2">
      <div>
        <p
          v-if="data.eyebrow"
          class="text-xs font-semibold uppercase tracking-widest text-primary"
        >
          {{ data.eyebrow }}
        </p>

        <h2 class="mt-2 text-2xl font-bold">
          {{ data.title || "Visit Our Location" }}
        </h2>

        <p class="mt-3 text-sm text-muted-foreground">
          {{ data.subtitle || "Find our location and contact information." }}
        </p>
      </div>

      <div class="grid gap-3 text-sm">
        <p v-if="data.location_name">
          <span class="font-medium">Location:</span>
          <span class="text-muted-foreground"> {{ data.location_name }}</span>
        </p>

        <p v-if="data.address">
          <span class="font-medium">Address:</span>
          <span class="text-muted-foreground"> {{ data.address }}</span>
        </p>

        <p v-if="data.phone">
          <span class="font-medium">Phone:</span>
          <span class="text-muted-foreground"> {{ data.phone }}</span>
        </p>

        <p v-if="data.email">
          <span class="font-medium">Email:</span>
          <span class="text-muted-foreground"> {{ data.email }}</span>
        </p>

        <p v-if="data.whatsapp">
          <span class="font-medium">WhatsApp:</span>
          <span class="text-muted-foreground"> {{ data.whatsapp }}</span>
        </p>
      </div>
    </div>
  </section>
</template>
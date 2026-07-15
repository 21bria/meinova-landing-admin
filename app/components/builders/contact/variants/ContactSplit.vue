<script setup lang="ts">
import { MapPin } from "lucide-vue-next"
defineProps<{
  data: Record<string, any>
}>()
</script>

<template>
  <section class="overflow-hidden rounded-2xl bg-background">
    <div class="grid gap-6 p-6 md:grid-cols-2">
      <div class="space-y-5">
        <div>
          <p v-if="data.eyebrow" class="text-xs font-semibold uppercase tracking-widest text-primary">
            {{ data.eyebrow }}
          </p>

          <h2 class="mt-2 text-2xl font-bold">
            {{ data.title || "Get In Touch" }}
          </h2>

          <p class="mt-3 text-sm text-muted-foreground">
            {{ data.subtitle }}
          </p>
        </div>

        <div class="grid gap-3">
          <div v-if="data.location_name" class="rounded-xl border p-3">
            <p class="font-medium">
              {{ data.location_name }}
            </p>

            <p v-if="data.address" class="mt-1 text-sm text-muted-foreground">
              {{ data.address }}
            </p>
          </div>

          <div v-if="data.phone" class="rounded-xl border p-3">
            📞 {{ data.phone }}
          </div>

          <div v-if="data.email" class="rounded-xl border p-3">
            ✉ {{ data.email }}
          </div>

          <div v-if="data.whatsapp" class="rounded-xl border p-3">
            💬 {{ data.whatsapp }}
          </div>

          <Button v-if="data.map_url"as-child>
            <a :href="data.map_url" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2" >
              <MapPin class="h-4 w-4" />
              Open Location
            </a>
          </Button>
        </div>
      </div>

      <div v-if="data.show_form ?? true" class="rounded-2xl border bg-muted/30 p-4">
        <h3 class="font-semibold">Send Message</h3>

        <div class="mt-4 grid gap-3">
          <div class="h-10 rounded-md border bg-background px-3 py-2 text-sm text-muted-foreground">
            Your name
          </div>

          <div class="h-10 rounded-md border bg-background px-3 py-2 text-sm text-muted-foreground">
            Email address
          </div>

          <div class="h-24 rounded-md border bg-background px-3 py-2 text-sm text-muted-foreground">
            Message
          </div>

          <div
            class="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground">
            Send Message
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
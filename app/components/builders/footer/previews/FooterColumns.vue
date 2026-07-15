<script setup lang="ts">
const currentYear = new Date().getFullYear()
defineProps<{
  data: Record<string, any>
}>()

function links(data: Record<string, any>) {
  return Array.isArray(data.links) ? data.links : []
}
</script>

<template>
  <footer class="rounded-2xl border bg-background p-8">
    <div class="grid gap-8 md:grid-cols-3">
      <div>
        <h3 class="text-lg font-bold">
          {{ data.company_name || "Company Name" }}
        </h3>

        <p class="mt-2 text-sm text-muted-foreground">
          {{ data.tagline || "Building sustainable growth." }}
        </p>

        <p
          v-if="data.description"
          class="mt-4 text-sm leading-6 text-muted-foreground"
        >
          {{ data.description }}
        </p>
      </div>

      <div>
        <h4 class="text-sm font-semibold">Navigation</h4>

        <div class="mt-4 grid gap-2 text-sm text-muted-foreground">
          <a
            v-for="(item, index) in links(data)"
            :key="index"
            :href="item.url || '#'"
            class="hover:text-foreground"
          >
            {{ item.title || "Footer Link" }}
          </a>

          <span v-if="!links(data).length">
            Add footer links
          </span>
        </div>
      </div>

      <div>
        <h4 class="text-sm font-semibold">Contact</h4>

        <div class="mt-4 grid gap-2 text-sm text-muted-foreground">
          <p v-if="data.address">{{ data.address }}</p>
          <p v-if="data.phone">{{ data.phone }}</p>
          <p v-if="data.email">{{ data.email }}</p>
        </div>
      </div>
    </div>

    <div class="mt-8 border-t pt-5">
    <div
      class="flex flex-col gap-3 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between"
    >
      <p>
        {{
          data.copyright ||
          `© ${currentYear} ${data.company_name || "Company Name"}. All rights reserved.`
        }}
      </p>

      <div
        v-if="data.legal_links?.length"
        class="flex flex-wrap gap-4"
      >
        <a
          v-for="(item, index) in data.legal_links"
          :key="index"
          :href="item.url || '#'"
          class="hover:text-foreground"
        >
          {{ item.title }}
        </a>
      </div>
    </div>
  </div>
  </footer>
</template>
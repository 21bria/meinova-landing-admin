<script setup lang="ts">
const currentYear = new Date().getFullYear()
defineProps<{
  data: Record<string, any>

}>()

function links(data: Record<string, any>) {
  return Array.isArray(data.links) ? data.links : []
}

function socialLinks(data: Record<string, any>) {
  const socials = data.socials ?? {}

  return [
    { label: "Facebook", url: socials.facebook },
    { label: "Instagram", url: socials.instagram },
    { label: "LinkedIn", url: socials.linkedin },
    { label: "YouTube", url: socials.youtube },
  ].filter((item) => item.url)
}
</script>

<template>
  <footer class="overflow-hidden rounded-2xl bg-zinc-950 text-white">
    <div class="grid gap-8 p-8 md:grid-cols-4">
      <div class="md:col-span-2">
        <h3 class="text-xl font-bold">
          {{ data.company_name || "Company Name" }}
        </h3>

        <p class="mt-2 text-sm text-zinc-300">
          {{ data.tagline || "Building sustainable growth." }}
        </p>

        <p
          v-if="data.description"
          class="mt-4 max-w-md text-sm leading-6 text-zinc-400"
        >
          {{ data.description }}
        </p>
      </div>

      <div>
        <h4 class="text-sm font-semibold">Quick Links</h4>

        <div class="mt-4 grid gap-2 text-sm text-zinc-400">
          <a
            v-for="(item, index) in links(data)"
            :key="index"
            :href="item.url || '#'"
            class="hover:text-white"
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

        <div class="mt-4 grid gap-2 text-sm text-zinc-400">
          <p v-if="data.address">{{ data.address }}</p>
          <p v-if="data.phone">{{ data.phone }}</p>
          <p v-if="data.email">{{ data.email }}</p>
        </div>
      </div>
    </div>
  <div class="border-t border-white/10 px-8 py-5">
    <div class="flex flex-col gap-4 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between">
      <p>
        {{
          data.copyright ||
          `© ${currentYear} ${data.company_name || "Company Name"}. All rights reserved.`
        }}
      </p>

      <div class="flex flex-wrap items-center gap-4">
        <a
          v-for="(item, index) in data.legal_links ?? []"
          :key="index"
          :href="item.url || '#'"
          class="hover:text-white"
        >
          {{ item.title }}
        </a>

        <template v-if="data.show_social ?? true">
          <a
            v-for="item in socialLinks(data)"
            :key="item.label"
            :href="item.url"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-white"
          >
            {{ item.label }}
          </a>
        </template>
      </div>
    </div>
  </div>

  </footer>
</template>
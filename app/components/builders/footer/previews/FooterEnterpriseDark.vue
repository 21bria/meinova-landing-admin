<script setup lang="ts">
import {
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
} from "lucide-vue-next"

const props = defineProps<{
  data: Record<string, any>
}>()

const currentYear = new Date().getFullYear()

const links = computed(() =>
  Array.isArray(props.data.links) ? props.data.links : []
)

const legalLinks = computed(() =>
  Array.isArray(props.data.legal_links) ? props.data.legal_links : []
)

const socials = computed(() => {
  const item = props.data.socials ?? {}

  return [
    { label: "Twitter", url: item.twitter, icon: Twitter },
    { label: "LinkedIn", url: item.linkedin, icon: Linkedin },
    { label: "Instagram", url: item.instagram, icon: Instagram },
    { label: "YouTube", url: item.youtube, icon: Youtube },
  ].filter((social) => social.url)
})
</script>

<template>
  <footer class="overflow-hidden rounded-2xl bg-black text-white">
    <div class="relative">
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.18),transparent_45%)]" />
      <div class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div class="relative grid gap-10 px-8 py-12 md:grid-cols-3">
        <div>
          <div class="flex items-center gap-3">
            <img
              v-if="data.logo_url"
              :src="data.logo_url"
              :alt="data.company_name || 'Company Logo'"
              class="h-10 w-auto object-contain"
            />

            <h3 class="text-lg font-bold uppercase tracking-[0.25em]">
              {{ data.company_name || "Company Name" }}
            </h3>
          </div>

          <p class="mt-6 text-sm text-zinc-400">
            {{ data.tagline || "Integrated digital company ecosystem." }}
          </p>

          <div
            v-if="data.show_social ?? true"
            class="mt-10 flex flex-wrap gap-3"
          >
            <a
              v-for="item in socials"
              :key="item.label"
              :href="item.url"
              target="_blank"
              rel="noopener noreferrer"
              class="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-zinc-400 transition hover:border-white/30 hover:text-white"
            >
              <component :is="item.icon" class="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 class="text-sm font-bold">
            {{ data.address_title || data.company_name || "Company Office" }}
          </h4>

          <div class="mt-4 whitespace-pre-line text-sm leading-7 text-zinc-400">
            {{ data.address || "Company address" }}
          </div>

          <div class="mt-6 grid gap-3 text-sm text-zinc-400">
            <p v-if="data.phone">
              <span class="mr-3 text-zinc-500">T</span>
              {{ data.phone }}
            </p>

            <p v-if="data.email">
              <span class="mr-3 text-zinc-500">E</span>
              {{ data.email }}
            </p>
          </div>
        </div>

        <div>
          <h4 class="text-sm font-bold">
            {{ data.links_title || "Products" }}
          </h4>

          <div class="mt-6 grid gap-4 text-sm text-zinc-400">
            <a
              v-for="(item, index) in links"
              :key="index"
              :href="item.url || '#'"
              class="transition hover:text-white"
            >
              {{ item.title || "Footer Link" }}
            </a>

            <span v-if="!links.length">
              Add footer links
            </span>
          </div>
        </div>
      </div>

      <div class="relative border-t border-amber-500/20 px-8 py-6">
        <div class="flex flex-col gap-4 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between">
          <p>
            © {{ currentYear }} {{ data.company_name || "Company Name" }}. All rights reserved.
            <template v-if="data.designed_by">
              Designed by
              <a
                :href="data.designed_by_url || '#'"
                target="_blank"
                rel="noopener noreferrer"
                class="text-amber-500 hover:text-amber-400"
              >
                {{ data.designed_by }}
              </a>
            </template>
          </p>

          <div
            v-if="legalLinks.length"
            class="flex flex-wrap gap-4"
          >
            <a
              v-for="(item, index) in legalLinks"
              :key="index"
              :href="item.url || '#'"
              class="transition hover:text-white"
            >
              {{ item.title }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
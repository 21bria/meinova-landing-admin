<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

import FooterPreviewRenderer from "./previews/FooterPreviewRenderer.vue"

type FooterLink = {
  title: string
  url: string
}

type FooterLegalLink = {
  title: string
  url: string
}

const model = defineModel<Record<string, any>>({
  default: {
    layout: "footer_enterprise_dark",

    company_name: "",
    logo_url: "",
    tagline: "",
    description: "",

    address_title: "",
    address: "",
    phone: "",
    email: "",

    links_title: "Products",

    designed_by: "",
    designed_by_url: "",

    show_social: true,

    socials: {
      twitter: "",
      facebook: "",
      instagram: "",
      linkedin: "",
      youtube: "",
    },

    links: [],
    legal_links: [
      {
        title: "Terms & Conditions",
        url: "/terms",
      },
      {
        title: "Privacy Policy",
        url: "/privacy-policy",
      },
    ],
  },
})

function update(key: string, value: any) {
  model.value = {
    ...model.value,
    [key]: value,
  }
}

function updateSocial(key: string, value: string) {
  model.value = {
    ...model.value,
    socials: {
      ...(model.value.socials ?? {}),
      [key]: value,
    },
  }
}

function links(): FooterLink[] {
  return Array.isArray(model.value.links) ? model.value.links : []
}

function syncLinks(next: FooterLink[]) {
  update("links", next)
}

function createLink(): FooterLink {
  return {
    title: "",
    url: "",
  }
}

function addLink() {
  syncLinks([...links(), createLink()])
}

function removeLink(index: number) {
  syncLinks(links().filter((_, i) => i !== index))
}

function updateLink(index: number, key: keyof FooterLink, value: string) {
  const next = links().map((item) => ({
    title: item.title ?? "",
    url: item.url ?? "",
  }))

  next[index] = {
    ...(next[index] ?? createLink()),
    [key]: value,
  }

  syncLinks(next)
}

function legalLinks(): FooterLegalLink[] {
  return Array.isArray(model.value.legal_links)
    ? model.value.legal_links
    : []
}

function syncLegalLinks(next: FooterLegalLink[]) {
  update("legal_links", next)
}

function createLegalLink(): FooterLegalLink {
  return {
    title: "",
    url: "",
  }
}

function addLegalLink() {
  syncLegalLinks([...legalLinks(), createLegalLink()])
}

function removeLegalLink(index: number) {
  syncLegalLinks(legalLinks().filter((_, i) => i !== index))
}

function updateLegalLink(
  index: number,
  key: keyof FooterLegalLink,
  value: string
) {
  const next = legalLinks().map((item) => ({
    title: item.title ?? "",
    url: item.url ?? "",
  }))

  next[index] = {
    ...(next[index] ?? createLegalLink()),
    [key]: value,
  }

  syncLegalLinks(next)
}
</script>

<template>
  <div class="grid gap-5 rounded-2xl border p-5">
    <div class="flex items-center justify-between gap-4">
      <div>
        <h3 class="font-semibold">Footer Builder</h3>
        <p class="text-xs text-muted-foreground">
          Build footer sections with company information, contact details, social links, navigation links, and legal links.
        </p>
      </div>

      <Button type="button" variant="outline" size="sm" @click="addLink">
        + Add Link
      </Button>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
      <div class="grid gap-2">
        <label class="text-sm font-medium">Layout</label>

        <Select
          :model-value="model.layout ?? 'footer_enterprise_dark'"
          @update:model-value="update('layout', $event as string)"
        >
          <SelectTrigger class="w-full">
            <SelectValue placeholder="Select footer layout" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectItem value="footer_enterprise_dark">Enterprise Dark Footer</SelectItem>
              <SelectItem value="footer_corporate">Corporate Footer</SelectItem>
              <SelectItem value="footer_columns">Footer Columns</SelectItem>
              <SelectItem value="footer_simple">Simple Footer</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Company Name</label>
        <Input
          :model-value="model.company_name ?? ''"
          placeholder="Company Name"
          @update:model-value="update('company_name', String($event))"
        />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Logo URL</label>
        <Input
          :model-value="model.logo_url ?? ''"
          placeholder="/images/logo-white.png"
          @update:model-value="update('logo_url', String($event))"
        />
      </div>

      <div class="grid gap-2 md:col-span-3">
        <label class="text-sm font-medium">Tagline</label>
        <Input
          :model-value="model.tagline ?? ''"
          placeholder="Integrated digital company ecosystem."
          @update:model-value="update('tagline', String($event))"
        />
      </div>
    </div>

    <div class="grid gap-2">
      <label class="text-sm font-medium">Description</label>
      <Textarea
        :model-value="model.description ?? ''"
        rows="3"
        placeholder="Short company description for footer."
        @update:model-value="update('description', String($event))"
      />
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div class="grid gap-2">
        <label class="text-sm font-medium">Address Title</label>
        <Input
          :model-value="model.address_title ?? ''"
          placeholder="Address"
          @update:model-value="update('address_title', String($event))"
        />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Links Title</label>
        <Input
          :model-value="model.links_title ?? ''"
          placeholder="Products"
          @update:model-value="update('links_title', String($event))"
        />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Address</label>
        <Textarea
          :model-value="model.address ?? ''"
          rows="4"
          placeholder="Company address"
          @update:model-value="update('address', String($event))"
        />
      </div>

      <div class="grid gap-4">
        <div class="grid gap-2">
          <label class="text-sm font-medium">Phone</label>
          <Input
            :model-value="model.phone ?? ''"
            placeholder="+62 812 0000 0000"
            @update:model-value="update('phone', String($event))"
          />
        </div>

        <div class="grid gap-2">
          <label class="text-sm font-medium">Email</label>
          <Input
            :model-value="model.email ?? ''"
            placeholder="hello@company.com"
            @update:model-value="update('email', String($event))"
          />
        </div>
      </div>
    </div>

    <div class="rounded-xl border p-4">
      <div class="mb-4 flex items-center justify-between">
        <div>
          <h4 class="font-semibold">Social Links</h4>
          <p class="text-xs text-muted-foreground">
            Optional social media links.
          </p>
        </div>

        <Switch
          :checked="model.show_social ?? true"
          @update:checked="update('show_social', $event)"
        />
      </div>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Input
          :model-value="model.socials?.twitter ?? ''"
          placeholder="Twitter / X URL"
          @update:model-value="updateSocial('twitter', String($event))"
        />

        <Input
          :model-value="model.socials?.facebook ?? ''"
          placeholder="Facebook URL"
          @update:model-value="updateSocial('facebook', String($event))"
        />

        <Input
          :model-value="model.socials?.instagram ?? ''"
          placeholder="Instagram URL"
          @update:model-value="updateSocial('instagram', String($event))"
        />

        <Input
          :model-value="model.socials?.linkedin ?? ''"
          placeholder="LinkedIn URL"
          @update:model-value="updateSocial('linkedin', String($event))"
        />

        <Input
          :model-value="model.socials?.youtube ?? ''"
          placeholder="YouTube URL"
          @update:model-value="updateSocial('youtube', String($event))"
        />
      </div>
    </div>

    <div class="grid gap-4">
      <div class="flex items-center justify-between">
        <div>
          <h4 class="font-semibold">Footer Links</h4>
          <p class="text-xs text-muted-foreground">
            Add quick links such as About, Projects, News, Careers, Products, and Contact.
          </p>
        </div>

        <Button type="button" variant="outline" size="sm" @click="addLink">
          + Add Link
        </Button>
      </div>

      <div
        v-for="(item, index) in links()"
        :key="index"
        class="grid gap-4 rounded-xl border p-4"
      >
        <div class="flex items-center justify-between">
          <p class="text-sm font-semibold">
            Link {{ index + 1 }}
          </p>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            class="text-destructive"
            @click="removeLink(index)"
          >
            Remove
          </Button>
        </div>

        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Input
            :model-value="item.title ?? ''"
            placeholder="ERP Platform"
            @update:model-value="updateLink(index, 'title', String($event))"
          />

          <Input
            :model-value="item.url ?? ''"
            placeholder="/products/erp-platform"
            @update:model-value="updateLink(index, 'url', String($event))"
          />
        </div>
      </div>

      <div
        v-if="!links().length"
        class="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground"
      >
        No footer links yet. Click Add Link.
      </div>
    </div>

    <div class="grid gap-4">
      <div class="flex items-center justify-between">
        <div>
          <h4 class="font-semibold">Legal Links</h4>
          <p class="text-xs text-muted-foreground">
            Add legal pages such as Terms, Privacy Policy, Cookie Policy, or Disclaimer.
          </p>
        </div>

        <Button type="button" variant="outline" size="sm" @click="addLegalLink">
          + Add Legal Link
        </Button>
      </div>

      <div
        v-for="(item, index) in legalLinks()"
        :key="index"
        class="grid gap-4 rounded-xl border p-4"
      >
        <div class="flex items-center justify-between">
          <p class="text-sm font-semibold">
            Legal Link {{ index + 1 }}
          </p>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            class="text-destructive"
            @click="removeLegalLink(index)"
          >
            Remove
          </Button>
        </div>

        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Input
            :model-value="item.title ?? ''"
            placeholder="Privacy Policy"
            @update:model-value="updateLegalLink(index, 'title', String($event))"
          />

          <Input
            :model-value="item.url ?? ''"
            placeholder="/privacy-policy"
            @update:model-value="updateLegalLink(index, 'url', String($event))"
          />
        </div>
      </div>

      <div
        v-if="!legalLinks().length"
        class="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground"
      >
        No legal links yet. Click Add Legal Link.
      </div>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div class="grid gap-2">
        <label class="text-sm font-medium">Designed By</label>
        <Input
          :model-value="model.designed_by ?? ''"
          placeholder="Bria Meinardus"
          @update:model-value="update('designed_by', String($event))"
        />
      </div>

      <div class="grid gap-2">
        <label class="text-sm font-medium">Designed By URL</label>
        <Input
          :model-value="model.designed_by_url ?? ''"
          placeholder="https://example.com"
          @update:model-value="update('designed_by_url', String($event))"
        />
      </div>
    </div>

    <FooterPreviewRenderer :data="model" />
  </div>
</template>
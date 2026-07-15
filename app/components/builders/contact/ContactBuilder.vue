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

import ContactPreviewRenderer from "./previews/ContactPreviewRenderer.vue"

const model = defineModel<Record<string, any>>({
    default: {
        layout: "contact_split",

        eyebrow: "",
        title: "Get In Touch",
        subtitle: "We are ready to support your business.",

        location_name: "",
        address: "",
        phone: "",
        email: "",
        whatsapp: "",
        map_url: "",

        show_form: true,
        show_map: true,
        show_social: true,

        socials: {
            facebook: "",
            instagram: "",
            linkedin: "",
            youtube: "",
        },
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
function updateMapUrl(value: string) {
    let url = value

    const match = value.match(/src="([^"]+)"/)

    if (match?.[1]) {
        url = match[1]
    }

    update("map_url", url)
}

</script>

<template>
    <div class="grid gap-5 rounded-2xl border p-5">
        <div>
            <h3 class="font-semibold">Contact Builder</h3>
            <p class="text-xs text-muted-foreground">
                Build dynamic contact sections with company details, map, form, and social links.
            </p>
        </div>

        <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div class="grid gap-2">
                <label class="text-sm font-medium">Layout</label>

                <Select :model-value="model.layout ?? 'contact_split'"
                    @update:model-value="update('layout', $event as string)">
                    <SelectTrigger class="w-full">
                        <SelectValue placeholder="Select contact layout" />
                    </SelectTrigger>

                    <SelectContent>
                        <SelectGroup>
                            <SelectItem value="contact_split">Split Contact + Form</SelectItem>
                            <SelectItem value="contact_cards">Contact Cards</SelectItem>
                            <SelectItem value="contact_map">Map Focus</SelectItem>
                            <SelectItem value="contact_simple">Simple Contact</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>

            <div class="flex items-center justify-between rounded-lg border p-3">
                <div>
                    <p class="text-sm font-medium">Show Form</p>
                    <p class="text-xs text-muted-foreground">
                        Display contact form preview
                    </p>
                </div>

                <Switch :checked="model.show_form ?? true" @update:checked="update('show_form', $event)" />
            </div>

            <div class="flex items-center justify-between rounded-lg border p-3">
                <div>
                    <p class="text-sm font-medium">Show Map</p>
                    <p class="text-xs text-muted-foreground">
                        Display map area
                    </p>
                </div>

                <Switch :checked="model.show_map ?? true" @update:checked="update('show_map', $event)" />
            </div>
        </div>

        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Input :model-value="model.eyebrow ?? ''" placeholder="Contact Us"
                @update:model-value="update('eyebrow', String($event))" />

            <Input :model-value="model.title ?? ''" placeholder="Get In Touch"
                @update:model-value="update('title', String($event))" />

            <Textarea class="md:col-span-2" :model-value="model.subtitle ?? ''" rows="3"
                placeholder="We are ready to support your business."
                @update:model-value="update('subtitle', String($event))" />
        </div>

        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div class="grid gap-2">
                <label class="text-sm font-medium">Location Name</label>

                <Input :model-value="model.location_name ?? ''" placeholder="Head Office"
                    @update:model-value="update('location_name', String($event))" />

                <p class="text-xs text-muted-foreground">
                    Example: Head Office, Branch Office, Factory, Warehouse, or Project Site.
                </p>
            </div>

            <div class="gap-2">
                <label class="text-sm font-medium">Phone Number</label>

                <Input :model-value="model.phone ?? ''" placeholder="+62 812 0000 0000"
                    @update:model-value="update('phone', String($event))" />
            </div>


            <Textarea class="md:col-span-2" :model-value="model.address ?? ''" rows="3" placeholder="Company address"
                @update:model-value="update('address', String($event))" />

            <Input :model-value="model.email ?? ''" placeholder="hello@company.com"
                @update:model-value="update('email', String($event))" />

            <Input :model-value="model.whatsapp ?? ''" placeholder="+62 812 0000 0000"
                @update:model-value="update('whatsapp', String($event))" />

            <div class="grid gap-2 md:col-span-2">
                <label class="text-sm font-medium">Google Maps Link</label>

                <Input :model-value="model.map_url ?? ''" placeholder="https://maps.app.goo.gl/..."
                    @update:model-value="updateMapUrl(String($event))" />

                <p class="text-xs text-muted-foreground">
                    Use the Google Maps Embed URL from the "Embed a Map" tab to display a live map preview.
                </p>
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

                <Switch :checked="model.show_social ?? true" @update:checked="update('show_social', $event)" />
            </div>

            <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Input :model-value="model.socials?.facebook ?? ''" placeholder="Facebook URL"
                    @update:model-value="updateSocial('facebook', String($event))" />

                <Input :model-value="model.socials?.instagram ?? ''" placeholder="Instagram URL"
                    @update:model-value="updateSocial('instagram', String($event))" />

                <Input :model-value="model.socials?.linkedin ?? ''" placeholder="LinkedIn URL"
                    @update:model-value="updateSocial('linkedin', String($event))" />

                <Input :model-value="model.socials?.youtube ?? ''" placeholder="YouTube URL"
                    @update:model-value="updateSocial('youtube', String($event))" />
            </div>
        </div>

        <ContactPreviewRenderer :data="model" />
    </div>
</template>
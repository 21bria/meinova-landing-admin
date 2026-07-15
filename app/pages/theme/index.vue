<script setup lang="ts">
import ThemeTemplateForm from "@/modules/theme/components/ThemeTemplateForm.vue"
import SiteThemeForm from "@/modules/theme/components/SiteThemeForm.vue"
</script>

<template>
    <Tabs default-value="templates">
        <TabsList>
            <TabsTrigger value="templates">
                Theme Templates
            </TabsTrigger>

            <TabsTrigger value="site">
                Site Theme
            </TabsTrigger>
        </TabsList>

        <TabsContent value="templates">
            <ThemeTemplateForm />
        </TabsContent>

        <TabsContent value="site">
            <SiteThemeForm />
        </TabsContent>
    </Tabs>
</template>
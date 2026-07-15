<script setup lang="ts">
import HeroPreviewRenderer from "@/components/builders/hero/previews/HeroPreviewRenderer.vue"
import LandingPreviewRenderer from "@/components/builders/landing/previews/LandingPreviewRenderer.vue"
import ContentSplitPreviewRenderer from "@/components/builders/content/previews/ContentSplitPreviewRenderer.vue"
import StructuredPreviewRenderer from "@/components/builders/structured/previews/StructuredPreviewRenderer.vue"
import CardsPreviewRenderer from "@/components/builders/cards/previews/CardsPreviewRenderer.vue"
import ValuesPreviewRenderer from "@/components/builders/values/previews/ValuesPreviewRenderer.vue"
import QuotePreviewRenderer from "@/components/builders/quote/previews/QuotePreviewRenderer.vue"
import CtaPreviewRenderer from "@/components/builders/cta/previews/CtaPreviewRenderer.vue"
import ProjectsPreviewRenderer from "@/components/builders/projects/previews/ProjectsPreviewRenderer.vue"
import ContentPreviewRenderer from "@/components/builders/content/previews/ContentPreviewRenderer.vue"
import BannerPreviewRenderer from "@/components/builders/banner/previews/BannerPreviewRenderer.vue"
import FaqPreviewRenderer from "@/components/builders/faq/previews/FaqPreviewRenderer.vue"
import TeamPreviewRenderer from "@/components/builders/team/previews/TeamPreviewRenderer.vue"
import TimelinePreviewRenderer from "@/components/builders/timeline/previews/TimelinePreviewRenderer.vue"
import ContactPreviewRenderer from "@/components/builders/contact/previews/ContactPreviewRenderer.vue"
import FooterPreviewRenderer from "@/components/builders/footer/previews/FooterPreviewRenderer.vue"

const props = defineProps<{
  section: Record<string, any>
}>()

const sectionData = computed(() => props.section?.data ?? {})

const heroVariant = computed(() => {
  const data = sectionData.value

  return (
    data.variant ||
    data.hero_variant ||
    data.hero_layout ||
    data.layout ||
    "hero_default"
  )
})

const previewData = computed(() => {
  const data = sectionData.value

  return {
    ...data,

    title:
      data.title ||
      props.section?.title ||
      "",

    subtitle:
      data.subtitle ||
      props.section?.subtitle ||
      "",

    content:
      data.content ||
      props.section?.content ||
      "",

    image:
      data.image ||
      props.section?.image ||
      "",

    image_url:
      data.image_url ||
      props.section?.image_url ||
      "",
  }
})

const component = computed(() => {
  switch (props.section?.section_type) {
    case "landing_feature":
      return LandingPreviewRenderer
    case "content":
      return ContentPreviewRenderer
    case "split_content":
    case "rich_text":
      return ContentSplitPreviewRenderer

    case "structured_content":
      return StructuredPreviewRenderer

    case "cards":
      return CardsPreviewRenderer

    case "values":
      return ValuesPreviewRenderer

    case "quote":
      return QuotePreviewRenderer

    case "cta":
      return CtaPreviewRenderer
    
    case "project_feature":
    case "project_location":
    case "projects":
      return ProjectsPreviewRenderer

    case "banner":
      return BannerPreviewRenderer

    case "team":
      return TeamPreviewRenderer
    case "faq":
      return FaqPreviewRenderer
    case "timeline":
      return TimelinePreviewRenderer

    case "contact":
      return ContactPreviewRenderer
    case "footer":
      return FooterPreviewRenderer
      
    default:
      return null
  }
})
</script>

<template>
  <HeroPreviewRenderer v-if="section.section_type === 'hero'" :variant="heroVariant" :data="previewData" />
 <ValuesPreviewRenderer
    v-else-if="section.section_type === 'values'"
    :data="previewData"
    :show-chrome="false"
  />

    <BannerPreviewRenderer
      v-else-if="section.section_type === 'banner'"
      :data="previewData"
      :show-chrome="false"
    />

   <ContentSplitPreviewRenderer
    v-else-if="section.section_type === 'split_content'"
    :data="previewData"
    :show-chrome="false"
  />

   <StructuredPreviewRenderer
    v-else-if="section.section_type === 'structured_content'"
    :data="previewData"
    :show-chrome="false"
  />

    <CardsPreviewRenderer
      v-else-if="section.section_type === 'cards'"
      :data="previewData"
      :show-chrome="false"
    />

    <QuotePreviewRenderer
      v-else-if="section.section_type === 'quote'"
      :data="previewData"
      :show-chrome="false"
    />
    <CtaPreviewRenderer
      v-else-if="section.section_type === 'cta'"
      :data="previewData"
      :show-chrome="false"
    />

    <ProjectsPreviewRenderer
      v-else-if="['project_feature', 'project_location', 'projects'].includes(section.section_type)"
      :data="previewData"
      :show-chrome="false"
    />

    <FaqPreviewRenderer
      v-else-if="section.section_type === 'faq'"
      :data="previewData"
      :show-chrome="false"
    />

    <LandingPreviewRenderer
      v-else-if="section.section_type === 'landing_feature'"
      :data="previewData"
      :show-chrome="false"
    />

    <TeamPreviewRenderer
      v-else-if="section.section_type === 'team'"
      :data="previewData"
      :show-chrome="false"
    />
    
    <TimelinePreviewRenderer
      v-else-if="section.section_type === 'timeline'"
      :data="previewData"
      :show-chrome="false"
    />
    
    <ContactPreviewRenderer
      v-else-if="section.section_type === 'contact'"
      :data="previewData"
      :show-chrome="false"
    />
    <FooterPreviewRenderer
      v-else-if="section.section_type === 'footer'"
      :data="previewData"
      :show-chrome="false"
    />

  <component
    v-else-if="component"
    :is="component"
    :data="previewData"
    :showChrome="false"
  />

  <div v-else class="rounded-xl border border-dashed p-6 text-sm text-muted-foreground">
    Preview not available for section type:
    <strong>{{ section.section_type }}</strong>
  </div>
</template>
<script setup lang="ts">
const props = defineProps<{ data: Record<string, any> }>()

const image = computed(() => {
  const slide = props.data?.slides?.[0]

  return (
    slide?.image ||
    slide?.image_url ||
    props.data?.images?.[0]?.url ||
    props.data?.image ||
    ""
  )
})
const activeSlide = computed(() => {
  return props.data?.slides?.[0] ?? {}
})

const title = computed(() =>
  activeSlide.value.title ||
  props.data?.title ||
  "Hero Title"
)

const subtitle = computed(() =>
  activeSlide.value.subtitle ||
  props.data?.subtitle ||
  "Hero Subtitle"
)

</script>

<template>
  <div
    class="relative grid min-h-[420px] overflow-hidden rounded-xl border bg-background text-foreground md:grid-cols-[0.95fr_1.05fr]">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(59,130,246,0.10),transparent_30%)]" />
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_85%_35%,rgba(14,165,233,0.14),transparent_32%)]" />
    <div
      class="absolute inset-0 opacity-[0.25] bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:72px_72px]" />

    <div class="relative z-10 flex flex-col justify-center gap-5 px-8 py-10">
      <p class="text-[10px] font-black uppercase tracking-[0.42em] text-blue-600">
        {{ data.eyebrow || "DIGITAL PLATFORM" }}
      </p>

      <h3 class="max-w-[520px] text-[42px] font-black leading-[1.02] tracking-[-0.05em] text-foreground md:text-[56px]">
        {{ data.title || "Build Modern Business Websites" }}
      </h3>

      <p class="max-w-[520px] text-sm leading-7 text-muted-foreground">
        {{
          data.subtitle ||
          "Create professional pages, manage content, and publish faster with a flexible website builder."
        }}
      </p>

      <div class="mt-3 flex flex-wrap items-center gap-3">
        <div class="rounded-full bg-primary px-6 py-3 text-xs font-bold text-primary-foreground shadow-sm">
          {{ data.primary_button_text || "Get Started" }} →
        </div>

        <div class="rounded-full border bg-background px-6 py-3 text-xs font-bold text-foreground">
          {{ data.secondary_button_text || "Learn More" }}
        </div>
      </div>
    </div>

    <div class="relative z-10 grid min-h-[420px] place-items-center overflow-hidden p-8">
      <div class="absolute right-10 top-8 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
      <div class="absolute bottom-8 left-8 h-60 w-60 rounded-full bg-cyan-400/10 blur-3xl" />

      <div class="absolute right-16 top-20 h-44 w-44 rotate-6 rounded-[2rem] bg-blue-500/10" />
      <div class="absolute bottom-16 right-36 h-28 w-28 rounded-full bg-cyan-400/15" />

      <div class="relative h-[340px] w-full max-w-[460px]">
        <div class="absolute inset-4 rounded-[2rem] border bg-card/70 shadow-sm backdrop-blur" />

        <div
          class="absolute -left-2 top-10 rounded-2xl border bg-card/90 px-4 py-3 text-card-foreground shadow-xl backdrop-blur">
          <p class="text-[10px] font-black uppercase tracking-[0.25em] text-blue-600">
            Builder
          </p>
          <p class="text-xs text-muted-foreground">
            Multi-tenant ready
          </p>
        </div>

        <div
          class="absolute bottom-8 right-2 rounded-2xl border bg-card/90 px-4 py-3 text-card-foreground shadow-xl backdrop-blur">
          <p class="text-[10px] font-black uppercase tracking-[0.25em] text-cyan-600">
            CMS
          </p>
          <p class="text-xs text-muted-foreground">
            Visual sections
          </p>
        </div>

        <div class="absolute inset-0 overflow-hidden rounded-[2rem]">
          <img v-if="image" :src="image"
            class="absolute inset-0 h-full w-full object-cover object-center opacity-90 mix-blend-multiply dark:mix-blend-normal" />

          <div v-else
            class="absolute inset-8 grid place-items-center rounded-[1.5rem] border bg-gradient-to-br from-blue-500/10 via-background to-cyan-400/10">
            <div class="h-36 w-44 rounded-2xl bg-gradient-to-br from-blue-500/20 via-muted to-cyan-400/20" />
          </div>

          <div class="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
          <div class="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
          <div class="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
          <div class="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-background to-transparent" />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
const props = defineProps<{ data: Record<string, any> }>()

// const image = computed(() => props.data.images?.[0]?.url)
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

</script>

<template>
  <div
    class="relative grid min-h-[420px] overflow-hidden rounded-xl border bg-background text-foreground md:grid-cols-[0.55fr_0.45fr]"
  >
    <div
      class="absolute left-8 top-10 text-[260px] font-black leading-none text-muted/30"
    >
      M
    </div>

    <div class="relative z-10 flex flex-col justify-center gap-5 px-10 py-12">
      <p
        class="text-[10px] font-black uppercase tracking-[0.4em] text-red-500"
      >
        {{ data.eyebrow || "CREATIVE STUDIO" }}
      </p>

      <h3
        class="max-w-[520px] text-[46px] font-black leading-[1.08] tracking-[-0.04em] text-foreground"
      >
        {{ data.title || "Creative Web Design Studio" }}
      </h3>

      <p
        class="max-w-[420px] text-sm leading-7 text-muted-foreground"
      >
        {{
          data.subtitle ||
          "We create modern technologies and professional digital experiences for growing businesses."
        }}
      </p>

      <div class="mt-4">
        <div
          class="inline-flex rounded-none bg-red-500 px-8 py-3 text-xs font-bold text-white"
        >
          {{ data.primary_button_text || "Learn more" }}
        </div>
      </div>
    </div>

    <div class="relative min-h-[420px] overflow-hidden">
      <div
        class="absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent"
      />

      <img
        v-if="image"
        :src="image"
        class="absolute inset-0 h-full w-full object-cover grayscale"
      />

      <div
        v-else
        class="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,#111,transparent_30%),linear-gradient(135deg,#d4d4d8,#18181b)] dark:bg-[radial-gradient(circle_at_30%_40%,#fafafa,transparent_20%),linear-gradient(135deg,#18181b,#09090b)]"
      />

      <div class="absolute inset-0 bg-white/10 mix-blend-screen dark:bg-black/10" />

      <div
        class="absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle,currentColor_1px,transparent_1px)] bg-[size:8px_8px] text-border opacity-20"
      />
    </div>
  </div>
</template>
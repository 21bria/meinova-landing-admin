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

const labels = computed<string[]>(() =>
  Array.isArray(props.data.orbit_labels) && props.data.orbit_labels.length
    ? props.data.orbit_labels
    : ["Ni", "Fe", "MgO", "SiO₂"]
)

function orbitStyle(index: number) {
  const positions = [
    { top: "18%", right: "32%", transform: "rotate(24deg)" },
    { top: "54%", left: "8%", transform: "rotate(-80deg)" },
    { right: "10%", top: "38%", transform: "rotate(92deg)" },
    { right: "28%", bottom: "10%", transform: "rotate(68deg)" },
  ]

  return positions[index % positions.length]
}
</script>

<template>
  <div class="relative grid min-h-[360px] overflow-hidden rounded-xl bg-black text-white md:grid-cols-[1.05fr_1fr]">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_76%_38%,rgba(234,179,8,0.34),transparent_34%)]"></div>
    <div class="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.95)_0%,rgba(0,0,0,0.85)_38%,rgba(0,0,0,0.25)_72%,rgba(0,0,0,0.88)_100%)]"></div>
    <div class="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:70px_70px]"></div>

    <div class="relative z-10 flex flex-col justify-center gap-4 px-8 py-10">
      <p class="text-[10px] font-black uppercase tracking-[0.45em] text-yellow-400">
        {{ data.eyebrow || "KAWI NICKEL" }}
      </p>

      <h3 class="max-w-[430px] text-[42px] font-black leading-[0.95] tracking-[-0.05em] md:text-[54px]">
        {{ data.title || "Empowering Nickel Operations Engineering Excellence" }}
      </h3>

      <p class="max-w-[520px] text-sm leading-6 text-white/65">
        {{ data.subtitle || "We connect mining production, ore quality, stockpile inventory, shipment, GIS monitoring, and ESG into one intelligent digital mining ecosystem" }}
      </p>

      <div class="mt-2 flex items-center gap-4">
        <div class="rounded-full border border-yellow-400 px-5 py-2.5 text-xs font-black shadow-[0_0_25px_rgba(234,179,8,0.25)]">
          {{ data.primary_button_text || "Explore operations" }}
        </div>

        <div class="text-xs font-black text-white/85">
          {{ data.secondary_button_text || "View our services" }} →
        </div>
      </div>
    </div>

    <div class="relative z-10 grid min-h-[330px] place-items-center overflow-hidden">
      <div class="absolute h-[360px] w-[360px] rounded-full border border-yellow-300/15"></div>
      <div class="absolute h-[260px] w-[430px] rotate-[23deg] rounded-full border border-yellow-300/15"></div>
      <div class="absolute h-[190px] w-[430px] -rotate-[18deg] rounded-full border border-yellow-200/20"></div>
      <div class="absolute h-[390px] w-[220px] rotate-[38deg] rounded-full border border-yellow-300/10"></div>
      <div class="absolute h-[300px] w-[300px] rounded-full bg-yellow-400/20 blur-3xl"></div>

      <span
        v-for="(label, index) in labels"
        :key="label"
        class="absolute z-20 text-[10px] font-black tracking-[0.25em] text-white/70"
        :style="orbitStyle(Number(index))"
      >
        {{ label }}
      </span>

      <img
        v-if="image"
        :src="image"
        class="relative z-20 max-h-[260px] w-full object-contain drop-shadow-[0_0_70px_rgba(234,179,8,0.48)]"
      />

   <div
        v-else
        class="relative z-20 h-44 w-44 rotate-12"
      >
        <div
          class="absolute inset-0 shadow-[0_0_70px_rgba(234,179,8,0.45)]"
          style="
            clip-path: polygon(
              22% 8%,
              70% 0%,
              95% 28%,
              82% 72%,
              60% 100%,
              20% 88%,
              0% 42%
            );
            background:
              linear-gradient(
                135deg,
                #facc15,
                #57534e,
                #0f172a
              );
          "
        />

        <div
          class="absolute left-[38%] top-[15%] h-20 w-6 rotate-12 bg-white/10 blur-[1px]"
        />

        <div
          class="absolute left-[55%] top-[30%] h-12 w-4 rotate-45 bg-cyan-200/10"
        />
      </div>
    </div>
  </div>
</template>
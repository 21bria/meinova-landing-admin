<script setup lang="ts">
defineProps<{
  data: Record<string, any>
}>()
</script>

<template>
  <div class="relative overflow-hidden rounded-xl bg-[#242424] px-10 py-16 text-white">
    <div class="mx-auto max-w-6xl">
      <div class="mb-14 text-center">
        <p v-if="data.eyebrow" class="mb-3 text-[10px] font-black uppercase tracking-[0.35em] text-white/50">
          {{ data.eyebrow }}
        </p>

        <h2 class="text-4xl font-black md:text-5xl">
          {{ data.title || "Two Column Content" }}
        </h2>

        <div class="mx-auto mt-5 h-1 w-14 bg-white"></div>

        <p v-if="data.subtitle" class="mx-auto mt-5 max-w-3xl text-sm leading-7 text-white/65">
          {{ data.subtitle }}
        </p>
      </div>

      <div class="grid gap-12 md:grid-cols-2">
        <div>
          <h3 class="mb-4 text-3xl font-black">
            {{ data.left_title || "Left Title" }}
          </h3>

          <p class="text-base leading-8 text-white/80">
            {{
              data.left_content ||
              "Use this column for vision, message, explanation, comparison, or company narrative."
            }}
          </p>
        </div>

        <div>
          <h3 class="mb-4 text-3xl font-black">
            {{ data.right_title || "Right Title" }}
          </h3>

          <p class="text-base leading-8 text-white/80">
            {{
              data.right_content ||
              "Use this column for mission, strategy, second message, supporting explanation, or comparison content."
            }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
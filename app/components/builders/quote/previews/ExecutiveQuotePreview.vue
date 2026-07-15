<script setup lang="ts">
defineProps<{ data: Record<string, any> }>()
</script>

<template>
  <div class="relative overflow-hidden rounded-xl bg-black p-8 text-white">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_85%_35%,rgba(20,184,166,0.18),transparent_34%)]"></div>
    <div class="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:72px_72px]"></div>

    <div class="relative z-10 grid gap-8 md:grid-cols-[0.85fr_1.15fr]">
      <div class="grid place-items-center">
        <div class="relative h-72 w-full max-w-xs overflow-hidden rounded-[2rem] border border-white/10 bg-white/5">
          <img
            v-if="data.photo"
            :src="data.photo"
            class="h-full w-full object-cover object-center"
          />

          <div
            v-else
            class="grid h-full place-items-center text-sm text-white/40"
          >
            Executive Photo
          </div>
        </div>
      </div>

      <div class="flex flex-col justify-center gap-5">
        <p class="text-[10px] font-black uppercase tracking-[0.35em] text-teal-300">
          {{ data.eyebrow || "Leadership Message" }}
        </p>

        <blockquote class="text-3xl font-black leading-tight tracking-[-0.04em] md:text-4xl">
          “{{ data.quote || "Our commitment is to build a sustainable company that creates long-term value for all stakeholders." }}”
        </blockquote>

        <div>
          <p class="font-black">
            {{ data.author_name || "Author Name" }}
          </p>

          <p class="text-sm text-white/50">
            {{ data.author_position || "Author Position" }}
          </p>
        </div>

        <div
          v-if="data.primary_button_text"
          class="w-fit rounded-full border border-teal-300/30 px-5 py-2.5 text-xs font-bold text-teal-300"
        >
          {{ data.primary_button_text }} →
        </div>
      </div>
    </div>
  </div>
</template>
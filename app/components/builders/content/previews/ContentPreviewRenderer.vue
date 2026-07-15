<script setup lang="ts">
defineProps<{
    data: Record<string, any>
}>()
</script>
<template>
    <section class="overflow-hidden rounded-xl bg-background text-foreground">
        <div class="mx-auto max-w-5xl p-8 md:p-10">
            <p v-if="data.eyebrow" class="text-[10px] font-black uppercase tracking-[0.35em] text-muted-foreground">
                {{ data.eyebrow }}
            </p>

            <h2 v-if="data.title" class="text-3xl font-black tracking-[-0.04em] text-foreground">
                {{ data.title }}
            </h2>

            <p v-if="data.subtitle" class="mt-2 text-lg leading-8 text-muted-foreground">
                {{ data.subtitle }}
            </p>

            <div v-if="data.content" class="prose mt-2 max-w-none dark:prose-invert " v-html="data.content" />

            <div v-if="data.image || data.image_url" class="mt-10 overflow-hidden rounded-2xl bg-muted">
                <img :src="data.image_url || data.image" class="aspect-[16/7] w-full object-cover object-center" />
            </div>
        </div>
    </section>
</template>

<style>
.prose p {
  margin-top: 0.75rem;
  margin-bottom: 0.75rem;
  color: hsl(var(--muted-foreground));
}

.dark .prose p {
  color: rgb(180 180 190);
}
.prose h2 {
  background: none;   
  margin-top: 1rem;
  margin-bottom: 1rem;
}

</style>
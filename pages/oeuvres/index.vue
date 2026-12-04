<script setup lang="ts">
const { artworks, series } = useCatalogue()

const groups = computed(() => [
  ...series.value.map(s => ({
    id: s.id,
    title: s.title,
    statement: s.statement,
    items: artworks.value.filter(a => a.seriesId === s.id),
  })),
  {
    id: 'choisies',
    title: 'Œuvres choisies',
    statement: '',
    items: artworks.value.filter(a => !a.seriesId),
  },
].filter(g => g.items.length))

useSeoMeta({
  title: 'Œuvres — Simon MENET',
  description: 'Série Les Eaux intérieures et œuvres choisies.',
})
</script>

<template>
  <main class="px-5 py-12 md:px-16 md:py-16">
    <h1 class="sr-only">Œuvres</h1>

    <section v-for="g in groups" :key="g.id" class="mb-20 last:mb-0">
      <h2 class="text-3xl md:text-5xl">{{ g.title }}</h2>
      <p v-if="g.statement" class="mt-5 max-w-[60ch] text-lg">{{ g.statement }}</p>

      <div class="mt-10 grid items-end gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <NuxtLink v-for="a in g.items" :key="a.id" :to="`/oeuvres/${a.id}`" class="block">
          <img
            :src="sizedImage(a.images?.vue_principale, 800)"
            :srcset="imageSrcset(a.images?.vue_principale)"
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
            :style="{ aspectRatio: imageRatio(a.images?.vue_principale) }"
            :alt="a.title"
            loading="lazy"
            class="w-full"
          >
          <p class="mt-3 flex justify-between gap-4">
            <span class="font-medium">{{ a.title }}</span>
            <span class="shrink-0 text-[var(--ink-soft)]">
              {{ a.status === 'available' ? a.year : statusLabels[a.status] }}
            </span>
          </p>
        </NuxtLink>
      </div>
    </section>
  </main>
</template>

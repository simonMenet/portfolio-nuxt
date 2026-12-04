<script setup lang="ts">
const { artworks } = useCatalogue()

const hung = computed(() =>
  artworks.value
    .filter(a => a.images?.vue_principale)
    .map((a) => {
      const h = heightInCm(a)
      return { ...a, h, w: h * imageRatio(a.images.vue_principale) }
    }),
)

useSeoMeta({
  title: 'Simon MENET — Peinture',
  description: 'Peintures de Simon MENET, artiste peintre à Coise.',
  ogImage: () => sizedImage(hung.value[0]?.images.vue_principale, 1200),
})
</script>

<template>
  <main class="flex flex-col justify-between">
    <ul class="hanging flex-1" aria-label="Accrochage des toiles">
      <li v-for="(a, i) in hung" :key="a.id" :style="{ '--w': a.w, '--h': a.h }">
        <NuxtLink :to="`/oeuvres/${a.id}`" class="block">
          <img
            :src="sizedImage(a.images.vue_principale, 1000)"
            :alt="a.title"
            :loading="i < 4 ? 'eager' : 'lazy'"
          >
          <p class="caption text-sm leading-snug">
            <span class="block font-medium">{{ a.title }}</span>
            <span class="text-[var(--ink-soft)]">{{ formatDimensions(a.dimensions) }}</span>
          </p>
        </NuxtLink>
      </li>
    </ul>

    <div class="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 px-5 py-6 md:px-16">
      <div>
        <h1 class="text-2xl md:text-3xl">Simon MENET, peintre à Coise</h1>
        <p class="mt-2 text-[var(--ink-soft)]">Les toiles sont montrées à la même échelle. Faites défiler le mur.</p>
      </div>
      <NuxtLink to="/oeuvres" class="action">Voir les œuvres</NuxtLink>
    </div>
  </main>
</template>

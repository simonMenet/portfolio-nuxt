<script setup lang="ts">
import { defaultBiography, defaultManifesto } from '~/data/demarche'

const { data: demarche } = await useFetch<{ manifesto?: string | null, biography?: string | null }>(
  '/api/catalogue?type=demarche',
)

const { data: homepage } = await useFetch<{ heroImage?: string }>(
  '/api/catalogue?type=homepage',
)

function paragraphs(text: string) {
  return text.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean)
}

const manifesto = computed(() => paragraphs(demarche.value?.manifesto?.trim() || defaultManifesto))
const biography = computed(() => paragraphs(demarche.value?.biography?.trim() || defaultBiography))

useSeoMeta({
  title: 'Démarche — Simon MENET',
  description: 'Manifeste et biographie de l’artiste.',
})
</script>

<template>
  <main class="px-5 py-12 md:px-16 md:py-16">
    <h1 class="text-3xl md:text-5xl">Démarche</h1>

    <div class="mt-8 max-w-[34ch] space-y-5 text-2xl leading-snug md:max-w-[44ch] md:text-3xl md:leading-snug">
      <p v-for="(p, i) in manifesto" :key="`m-${i}`">{{ p }}</p>
    </div>

    <section class="mt-16 grid items-start gap-8 md:mt-24 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-14">
      <img
        v-if="homepage?.heroImage"
        :src="sizedImage(homepage.heroImage, 720)"
        alt="Portrait de Simon MENET"
        class="w-full max-w-sm"
      >
      <div class="max-w-[62ch] space-y-5 text-lg leading-relaxed">
        <h2 class="text-3xl">Simon MENET</h2>
        <p v-for="(p, i) in biography" :key="`b-${i}`">{{ p }}</p>
      </div>
    </section>
  </main>
</template>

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
  title: 'À propos — Simon MENET',
  description: 'Manifeste et biographie de l’artiste.',
})
</script>

<template>
  <main class="px-5 py-10 md:py-16">
    <!-- Une seule colonne centrée et étroite : le portrait en haut (format 4:5), puis les textes. -->
    <div class="mx-auto w-full max-w-[31rem]">
      <h1 class="sr-only">À propos</h1>

      <img
        v-if="homepage?.heroImage"
        :src="sizedImage(homepage.heroImage, 1000)"
        alt="Portrait de Simon MENET"
        class="aspect-[4/5] w-full object-cover object-[50%_25%]"
      >

      <div class="mt-10 space-y-5 text-center text-xl leading-snug md:text-2xl md:leading-snug">
        <p v-for="(p, i) in manifesto" :key="`m-${i}`">{{ p }}</p>
      </div>

      <section class="mt-14 space-y-5 text-lg leading-relaxed md:mt-20">
        <h2 class="text-2xl">Simon MENET</h2>
        <p v-for="(p, i) in biography" :key="`b-${i}`">{{ p }}</p>
      </section>
    </div>
  </main>
</template>

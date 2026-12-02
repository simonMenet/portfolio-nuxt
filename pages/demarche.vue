<script setup lang="ts">
import { defaultBiography, defaultManifesto } from '~/data/demarche'

const { data: demarche } = await useFetch<{ manifesto?: string | null, biography?: string | null }>(
  '/api/catalogue?type=demarche',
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
  <main class="p-8 md:p-20">
    <div class="grid gap-10 py-12 md:grid-cols-2">
      <p class="mono text-xs">MANIFESTE</p>

      <div class="max-w-xl space-y-6 text-lg">
        <p v-for="(p, i) in manifesto" :key="`m-${i}`">{{ p }}</p>

        <h2 class="display text-3xl">Simon MENET</h2>

        <p v-for="(p, i) in biography" :key="`b-${i}`">{{ p }}</p>
      </div>
    </div>
  </main>
</template>

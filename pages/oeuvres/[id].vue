<script setup lang="ts">
const route = useRoute()
const router = useRouter()
const { artworks } = useCatalogue()

function goBack() {
  if (typeof window !== 'undefined' && typeof window.history.state?.back === 'string') {
    router.back()
  } else {
    void navigateTo('/oeuvres')
  }
}

const a = computed(() => artworks.value.find(x => x.id === route.params.id))
const activeSlide = ref(0)

const slides = computed(() => {
  const images = a.value?.images
  if (!images) return []

  return [
    { src: images.vue_principale, label: 'Vue principale' },
    { src: images.vue_situation, label: 'Vue en situation' },
    { src: images.vue_detail, label: 'Vue de détail 1' },
    { src: images.vue_detail_2, label: 'Vue de détail 2' },
    { src: images.vue_detail_3, label: 'Vue de détail 3' },
  ].filter((slide): slide is { src: string, label: string } =>
    typeof slide.src === 'string' && slide.src.trim().length > 0,
  )
})

watch(() => a.value?.id, () => {
  activeSlide.value = 0
})

watch(() => slides.value.length, length => {
  if (activeSlide.value >= length) activeSlide.value = 0
})

const isAvailable = computed(() => a.value?.status === 'available')

const formattedPrice = computed(() => {
  const price = a.value?.price
  return price !== undefined && price !== null
    ? new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: Number.isInteger(price) ? 0 : 2,
      }).format(price)
    : null
})

const details = computed(() => {
  const x = a.value
  if (!x) return []
  return [
    ['Année', x.year],
    ['Technique', x.technique],
    ['Dimensions', formatDimensions(x.dimensions)],
    ['Prix', formattedPrice.value],
    ['Statut', statusLabels[x.status] ?? x.status],
  ].filter(([, value]) => value) as [string, string | number][]
})

const seoTitle = computed(() =>
  a.value ? `${a.value.title.trim()} — Simon MENET` : 'Œuvre — Simon MENET',
)

const seoDescription = computed(() => {
  if (!a.value) return 'Peinture de Simon MENET.'
  const details = [a.value.technique, a.value.dimensions, a.value.year].filter(Boolean).join(', ')
  return `${a.value.title.trim()}, peinture de Simon MENET${details ? ` — ${details}` : ''}.`
})

useSeoMeta({
  title: () => seoTitle.value,
  description: () => seoDescription.value,
  ogTitle: () => seoTitle.value,
  ogDescription: () => seoDescription.value,
  ogImage: () => a.value?.images?.vue_principale,
})
</script>

<template>
  <main
    v-if="a"
    class="grid min-h-0 grid-cols-1 gap-8 p-5 md:h-[calc(100svh-var(--header)-var(--footer))] md:flex-none md:grid-cols-[3fr_2fr] md:gap-14 md:overflow-hidden md:px-16 md:py-8"
  >
    <section
      v-if="slides.length"
      class="flex min-h-0 flex-col"
      role="region"
      aria-roledescription="carrousel"
      :aria-label="`Images de ${a.title}`"
    >
      <div
        class="flex min-h-0 flex-1 items-center justify-center"
        role="group"
        aria-roledescription="diapositive"
        :aria-label="`Image ${activeSlide + 1} sur ${slides.length} : ${slides[activeSlide]?.label}`"
      >
        <img
          :src="sizedImage(slides[activeSlide]?.src, 1600)"
          :alt="`${a.title} — ${slides[activeSlide]?.label}`"
          class="max-h-full max-w-full object-contain"
        >
      </div>

      <div v-if="slides.length > 1" class="mt-4 flex shrink-0 flex-wrap justify-center gap-3">
        <button
          v-for="(slide, index) in slides"
          :key="`${slide.label}-${index}`"
          type="button"
          :aria-label="`Afficher ${slide.label}`"
          :aria-pressed="activeSlide === index"
          class="border-2 p-0.5"
          :class="activeSlide === index ? 'border-[var(--water)]' : 'border-transparent'"
          @click="activeSlide = index"
        >
          <img :src="sizedImage(slide.src, 160)" alt="" class="h-14 w-14 object-cover">
        </button>
      </div>
    </section>

    <aside class="flex min-w-0 flex-col items-start md:justify-center md:overflow-y-auto md:p-1">
      <button type="button" class="mb-8 underline underline-offset-4 hover:text-[var(--water)]" @click="goBack">
        Retour
      </button>

      <h1 class="text-4xl md:text-5xl">{{ a.title }}</h1>

      <dl class="mt-8 grid grid-cols-[auto_1fr] gap-x-8 gap-y-2">
        <template v-for="[label, value] in details" :key="label">
          <dt class="text-[var(--ink-soft)]">{{ label }}</dt>
          <dd>{{ value }}</dd>
        </template>
      </dl>

      <NuxtLink v-if="isAvailable" :to="`/contact?ref=${a.id}`" class="action mt-10">
        Demande d’acquisition
      </NuxtLink>
      <button v-else type="button" disabled class="action mt-10">
        Demande d’acquisition
      </button>
    </aside>
  </main>

  <main v-else class="px-5 py-16 md:px-16">
    <h1 class="text-3xl">Œuvre introuvable</h1>
    <NuxtLink to="/oeuvres" class="action mt-8">Voir les œuvres</NuxtLink>
  </main>
</template>

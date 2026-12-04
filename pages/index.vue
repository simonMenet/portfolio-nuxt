<script setup lang="ts">
const { artworks } = useCatalogue()

interface CloseUp { id: string, title: string, src: string, zoomed: boolean, fx: number, fy: number }

// Une image par toile : la vue de détail si elle existe (déjà un gros plan),
// sinon la photo principale, zoomée sur l'œil.
const closeUps = computed(() =>
  artworks.value
    .map((a): CloseUp | null => {
      const detail = a.images?.vue_detail || a.images?.vue_detail_2 || a.images?.vue_detail_3
      const src = detail || a.images?.vue_principale
      const [fx, fy] = eyeFocus[a.id] ?? defaultEyeFocus
      return src ? { id: a.id, title: a.title, src, zoomed: !detail, fx, fy } : null
    })
    .filter((c): c is CloseUp => c !== null),
)

// Défilement : un gros plan toutes les SLIDE_MS, départ au hasard (sans défilement si l'utilisateur réduit les animations).
const SLIDE_MS = 6000
const pick = ref(0)
const ready = ref(false)
let timer: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  const count = closeUps.value.length
  if (count > 1) pick.value = Math.floor(Math.random() * count)
  ready.value = true
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (count > 1 && !reduceMotion) {
    timer = setInterval(() => {
      if (!document.hidden) pick.value = (pick.value + 1) % closeUps.value.length
    }, SLIDE_MS)
  }
})
onBeforeUnmount(() => clearInterval(timer))

const closeUp = computed(() => closeUps.value[pick.value % Math.max(closeUps.value.length, 1)])

useSeoMeta({
  title: 'Simon MENET — Peinture',
  description: 'Entre finition méticuleuse et inspiration joyeuse, les couleurs prennent vie et les émotions cachées se révèlent. Simon MENET, artiste peintre à Coise.',
  ogImage: () => sizedImage(closeUps.value[0]?.src, 1200),
})
</script>

<template>
  <main class="home">
    <div class="home-text">
      <h1>
        <span>À la jonction des mondes…</span>
        <span>Entre finition méticuleuse et inspiration joyeuse,</span>
        <span>entre traits géométriques et formes spontanées,</span>
        <span>les couleurs prennent vie,</span>
        <span>les émotions cachées se révèlent,</span>
        <span>les ambiances s’illuminent de la teinte de l’artiste.</span>
      </h1>
      <NuxtLink to="/oeuvres" class="action">Voir les œuvres</NuxtLink>
    </div>

    <NuxtLink v-if="closeUp" :to="`/oeuvres/${closeUp.id}`" class="home-detail" :aria-label="`Voir l’œuvre ${closeUp.title}`">
      <img
        v-for="(c, i) in closeUps"
        :key="c.id"
        :src="sizedImage(c.src, 2000)"
        :alt="i === pick ? `Détail de la toile ${c.title}` : ''"
        :loading="i === pick ? 'eager' : 'lazy'"
        :class="{ 'is-active': ready && i === pick, 'is-zoomed': c.zoomed }"
        :style="{ '--fx': `${c.fx}%`, '--fy': `${c.fy}%` }"
      >
    </NuxtLink>
  </main>
</template>

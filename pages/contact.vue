<script setup lang="ts">
useSeoMeta({
  title: 'Contact — Simon MENET',
  description: 'Écrire à l’atelier.',
})

const route = useRoute()
const { artworks } = useCatalogue()

const form = reactive({ name: '', email: '', message: '', website: '' })
const sending = ref(false)
const sent = ref(false)
const failed = ref(false)

// Œuvre concernée, quand on arrive depuis « Demande d’acquisition ».
const artwork = computed(() =>
  artworks.value.find(x => x.id === route.query.ref && x.status === 'available'),
)

onMounted(() => {
  watch(artwork, (value) => {
    if (value && !form.message) {
      form.message = `Bonjour, je suis intéressé(e) par l’œuvre « ${value.title.trim()} ».`
    }
  }, { immediate: true })
})

async function submit() {
  if (sending.value) return
  sending.value = true
  failed.value = false
  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: { ...form, artwork: artwork.value?.title ?? '' },
    })
    sent.value = true
  } catch {
    failed.value = true
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <main class="px-5 py-12 md:px-16 md:py-16">
    <div class="grid gap-12 md:grid-cols-[2fr_3fr] md:gap-14">
      <div>
        <h1 class="text-3xl md:text-5xl">Contact</h1>
        <address class="mt-8 not-italic leading-relaxed">
          Simon MENET<br>
          57 impasse des champs du moulin<br>
          73800 COISE<br>
          <a class="underline underline-offset-4" href="mailto:simon.menet.thibault@gmail.com">simon.menet.thibault@gmail.com</a>
        </address>
      </div>

      <form v-if="!sent" class="max-w-xl space-y-6" @submit.prevent="submit">
        <label class="block">
          Nom
          <input v-model="form.name" required maxlength="100" autocomplete="name" class="field">
        </label>
        <label class="block">
          Courriel
          <input v-model="form.email" required type="email" maxlength="200" autocomplete="email" class="field">
        </label>
        <label class="block">
          Message
          <textarea v-model="form.message" required maxlength="5000" rows="6" class="field" />
        </label>
        <input
          v-model="form.website"
          type="text"
          name="website"
          tabindex="-1"
          autocomplete="off"
          aria-hidden="true"
          class="hidden"
        >
        <button type="submit" :disabled="sending" class="action">
          {{ sending ? 'Envoi…' : 'Envoyer' }}
        </button>
        <p v-if="failed" role="alert">
          Le message n’a pas pu être envoyé. Écrivez-moi directement à
          <a class="underline" href="mailto:simon.menet.thibault@gmail.com">simon.menet.thibault@gmail.com</a>.
        </p>
      </form>

      <p v-else role="status" class="text-2xl">Merci, votre message a bien été envoyé.</p>
    </div>
  </main>
</template>

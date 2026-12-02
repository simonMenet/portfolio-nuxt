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
  <main class="p-8 md:p-20">
    <h1 class="display border-b-2 border-white pb-8 text-[2.25rem]">
      Contact
    </h1>

    <div class="grid gap-12 py-10 md:grid-cols-2">
      <div class="text-xs">
        SIMON MENET<br>
        57 impasse des champs du moulin<br>
        73800 COISE<br>
        <a href="mailto:simon.menet.thibault@gmail.com">
          simon.menet.thibault@gmail.com
        </a>
      </div>

      <form v-if="!sent" class="space-y-5" @submit.prevent="submit">
        <input
          v-model="form.name"
          required
          maxlength="100"
          autocomplete="name"
          aria-label="Nom"
          placeholder="Nom"
          class="w-full border-b-2 border-white bg-transparent p-3"
        >
        <input
          v-model="form.email"
          required
          type="email"
          maxlength="200"
          autocomplete="email"
          aria-label="Courriel"
          placeholder="Courriel"
          class="w-full border-b-2 border-white bg-transparent p-3"
        >
        <textarea
          v-model="form.message"
          required
          maxlength="5000"
          aria-label="Message"
          placeholder="Message"
          class="w-full border-b-2 border-white bg-transparent p-3"
        />
        <input
          v-model="form.website"
          type="text"
          name="website"
          tabindex="-1"
          autocomplete="off"
          aria-hidden="true"
          class="hidden"
        >
        <button
          type="submit"
          :disabled="sending"
          class="border-2 border-white p-4 text-xs transition-colors duration-200 hover:border-[#222222]"
        >
          {{ sending ? 'Envoi…' : 'Envoyer ↗' }}
        </button>
        <p v-if="failed" role="alert" class="text-sm">
          Le message n’a pas pu être envoyé. Écrivez-moi directement à
          <a class="underline" href="mailto:simon.menet.thibault@gmail.com">simon.menet.thibault@gmail.com</a>.
        </p>
      </form>

      <p v-else role="status">Merci, votre message a bien été envoyé.</p>
    </div>
  </main>
</template>
function clean(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

// Envoie le message du formulaire par e-mail via Resend (clé : NUXT_RESEND_API_KEY).
export default defineEventHandler(async (event) => {
  const body = await readBody<Record<string, unknown> | null>(event)

  // Champ piège invisible : seuls les robots le remplissent.
  if (clean(body?.website, 200)) return { ok: true }

  const name = clean(body?.name, 100).replace(/[\r\n]+/g, ' ')
  const email = clean(body?.email, 200)
  const message = clean(body?.message, 5000)
  const artwork = clean(body?.artwork, 150).replace(/[\r\n]+/g, ' ')

  if (!name || !message || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid form' })
  }

  const config = useRuntimeConfig(event)

  if (!config.resendApiKey) {
    console.error('[api/contact] NUXT_RESEND_API_KEY manquante')
    throw createError({ statusCode: 503, statusMessage: 'Contact unavailable' })
  }

  try {
    await $fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${config.resendApiKey}` },
      body: {
        from: config.contactFrom,
        to: [config.contactTo],
        reply_to: email,
        subject: artwork ? `Demande d’acquisition : ${artwork}` : `Message du site de ${name}`,
        text: `Nom : ${name}\nCourriel : ${email}\n${artwork ? `Œuvre : ${artwork}\n` : ''}\n${message}`,
      },
      timeout: 8000,
      retry: 0,
    })
  } catch (e) {
    console.error('[api/contact] Échec de l’envoi', (e as { statusCode?: number }).statusCode ?? 'réseau')
    throw createError({ statusCode: 502, statusMessage: 'Send failed' })
  }

  return { ok: true }
})

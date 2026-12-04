import type { Artwork } from '~/types/catalogue'

// Les URL Sanity contiennent la taille de l’image : …-1324x1324.jpg
export function imageRatio(url?: string) {
  const match = url?.match(/-(\d+)x(\d+)\.\w+$/)
  return match ? Number(match[1]) / Number(match[2]) : 1
}

export function sizedImage(url: string | undefined, width: number) {
  return url?.includes('cdn.sanity.io') ? `${url}?w=${width}&fit=max&auto=format` : url
}

export function imageSrcset(url?: string) {
  return url?.includes('cdn.sanity.io')
    ? [400, 800, 1200, 1800].map(w => `${sizedImage(url, w)} ${w}w`).join(', ')
    : undefined
}

// Hauteur réelle de la toile en cm. Le plus grand côté saisi est attribué au plus
// grand côté de la photo, car l’ordre hauteur/largeur varie selon les fiches.
export function heightInCm(artwork: Artwork) {
  const sides = (artwork.dimensions ?? '').match(/\d+(?:[.,]\d+)?/g)?.map(n => Number(n.replace(',', '.'))) ?? []
  const longest = sides.length ? Math.max(...sides.slice(0, 2)) : 60
  const ratio = imageRatio(artwork.images?.vue_principale)
  return ratio > 1 ? longest / ratio : longest
}

export function formatDimensions(dimensions?: string | null) {
  if (!dimensions?.trim()) return ''
  const text = dimensions.trim().replace(/\s*[x×]\s*/gi, ' × ')
  return /cm/i.test(text) ? text : `${text} cm`
}

export const statusLabels: Record<string, string> = {
  available: 'Disponible',
  reserved: 'Réservée',
  private_collection: 'Collection privée',
  sold: 'Vendu',
}

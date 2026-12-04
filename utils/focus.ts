// Position de l'œil sur la photo principale de chaque toile, en % (gauche, haut).
// Sert au zoom de la page d'accueil. Une nouvelle toile utilise la valeur par défaut
// (visage au centre, plutôt haut) : ajouter une ligne ici pour la cadrer précisément.
export const eyeFocus: Record<string, [number, number]> = {
  'a-fleur-d-eau': [41, 44],
  'meditation-entre-deux-eaux': [32, 33],
  'eclat-de-source2': [43, 37],
  'mincho': [43, 35],
  'femme-rousse': [63, 32],
  'le-catalan': [49, 41],
}

export const defaultEyeFocus: [number, number] = [50, 38]

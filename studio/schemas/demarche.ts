import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'demarche',
  title: 'Démarche — manifeste et biographie',
  type: 'document',
  fields: [
    defineField({
      name: 'manifesto',
      title: 'Manifeste',
      type: 'text',
      rows: 12,
      description: 'Séparez les paragraphes par une ligne vide.',
      initialValue: 'Je peins des lieux qui ne se laissent pas tout à fait nommer.\nL’eau, les murs et les horizons deviennent mémoire et matière.\n\nPar strates, je dépose, j’efface, laisse remonter la couche précédente.\nLa peinture observe les passages et ce qui persiste.',
    }),
    defineField({
      name: 'biography',
      title: 'Biographie',
      type: 'text',
      rows: 6,
      description: 'Séparez les paragraphes par une ligne vide.',
      initialValue: "Simon Menet, 47 ans, dessinateur et peintre passionné depuis son enfance, diplômé de l'École Nationale des Arts Appliqués & Image à Chambéry, a exploré ses talents artistiques sous de multiples facettes tout au long de sa vie: du dessin inspiré du monde de la bande dessinée à la création de costumes en travaillant le métal et le cuir, en passant par l'illustration classique puis digitale. Après une carrière dans l'industrie puis dans l'informatique, bricoleur, grimpeur, artiste martial, père,... il arrive à présent à une période de sa vie où il se consacre à explorer ses talents de peintre avec un enthousiasme d'enfant, couplé à une inspiration mature et sensible.\n\nSon médium favori est l'acrylique sur toile. Son style mêle harmonieusement dessin figuratif et ambiance abstraite avec des jeux captivants de couleurs et de textures.",
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Démarche — manifeste et biographie' }),
  },
})
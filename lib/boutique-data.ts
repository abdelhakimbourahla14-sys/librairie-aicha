export interface BoutiqueProduct {
  id: string
  title: string
  image: string
  price: number
  category: string
  inStock: boolean
  description: string
}

// Raw category names from IMA boutique → normalized slugs
export const boutiqueCategoryMap: Record<string, string> = {
  "Papeterie, loisirs & musique": "papeterie-loisirs-musique",
  "Maison & décoration": "maison-decoration",
  "Nos sélections": "selections",
  "Livres en français": "livres-francais",
  "Affiche / Affichette": "affiches",
  "Jeunesse": "jeunesse",
  "Autour de Byblos : artisanat, créations et arts de vivre": "artisanat",
  "Cadeaux": "cadeaux",
  "Livres en arabe": "livres-arabe",
  "Savon / porte savon": "savons",
  "Plateau, sous verre": "maison-decoration",
  "Marque-pages": "papeterie-loisirs-musique",
  "Autres": "autres",
}

export const boutiqueCategories = [
  { id: 'all', name: 'Tout voir', emoji: '🛍️' },
  { id: 'adulte', name: 'Adulte', emoji: '🤵' },
  { id: 'jeunesse', name: 'Jeunesse', emoji: '🎒' },
  { id: 'papeterie-loisirs-musique', name: 'Papeterie & Musique', emoji: '🎵' },
  { id: 'maison-decoration', name: 'Maison & Déco', emoji: '🏡' },
  { id: 'artisanat', name: 'Artisanat', emoji: '🪴' },
  { id: 'affiches', name: 'Affiches', emoji: '🖼️' },
  { id: 'cadeaux', name: 'Cadeaux', emoji: '🎁' },
  { id: 'savons', name: 'Savons & Bains', emoji: '🧼' },
]

// Loaded from boutique-data.json at build time
import rawData from '@/boutique-data.json'

function normalizeCategory(raw: string): string {
  return boutiqueCategoryMap[raw] ?? 'autres'
}

export const boutiqueProducts: BoutiqueProduct[] = (rawData as Array<{
  id: string; title: string; image: string; price: number; category: string; inStock: boolean; description: string
}>).map(p => ({
  ...p,
  category: normalizeCategory(p.category),
}))

export function getBoutiqueByCategory(categoryId: string): BoutiqueProduct[] {
  if (categoryId === 'all') return boutiqueProducts
  return boutiqueProducts.filter(p => p.category === categoryId)
}

export function searchBoutiqueProducts(query: string, categoryId?: string): BoutiqueProduct[] {
  const lower = query.toLowerCase()
  let filtered = boutiqueProducts.filter(
    p =>
      p.title.toLowerCase().includes(lower) ||
      p.description.toLowerCase().includes(lower) ||
      p.category.toLowerCase().includes(lower)
  )
  if (categoryId && categoryId !== 'all') {
    filtered = filtered.filter(p => p.category === categoryId)
  }
  return filtered
}

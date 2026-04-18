import type { Book } from '@/context/cart-context'

export const categories = [
  { id: 'all', name: 'Tous les livres', description: 'Explorez notre collection complète' },
  { id: 'litterature-maghrebine', name: 'Littérature Maghrébine', description: 'Romans et récits du Maghreb' },
  { id: 'poesie', name: 'Poésie', description: 'Vers et rimes arabes' },
  { id: 'histoire', name: 'Histoire', description: 'Histoire du monde arabe' },
  { id: 'jeunesse', name: 'Jeunesse', description: 'Pour les jeunes lecteurs' },
  { id: 'spiritualite', name: 'Spiritualité', description: 'Textes spirituels et philosophiques' },
  { id: 'art-culture', name: 'Art & Culture', description: 'Art islamique et culture arabe' },
]

export const books: Book[] = [
  // Littérature Maghrébine
  {
    id: '1',
    title: 'Le Passé Simple',
    author: 'Driss Chraïbi',
    price: 18.50,
    category: 'litterature-maghrebine',
    image: '/books/passe-simple.jpg',
    description: 'Un roman fondateur de la littérature maghrébine de langue française, une révolte contre la tradition patriarcale.'
  },
  {
    id: '2',
    title: 'Nedjma',
    author: 'Kateb Yacine',
    price: 21.00,
    category: 'litterature-maghrebine',
    image: '/books/nedjma.jpg',
    description: 'Chef-d\'œuvre de la littérature algérienne, une étoile filante dans le ciel de la francophonie.'
  },
  {
    id: '3',
    title: 'La Nuit Sacrée',
    author: 'Tahar Ben Jelloun',
    price: 19.90,
    category: 'litterature-maghrebine',
    image: '/books/nuit-sacree.jpg',
    description: 'Prix Goncourt 1987, suite de L\'Enfant de Sable, un récit envoûtant sur l\'identité.'
  },
  {
    id: '4',
    title: 'L\'Amour, la Fantasia',
    author: 'Assia Djebar',
    price: 22.00,
    category: 'litterature-maghrebine',
    image: '/books/amour-fantasia.jpg',
    description: 'Un roman autobiographique mêlant histoire personnelle et collective de l\'Algérie.'
  },
  // Poésie
  {
    id: '5',
    title: 'Les Contemplations',
    author: 'Mahmoud Darwich',
    price: 16.50,
    category: 'poesie',
    image: '/books/contemplations.jpg',
    description: 'Poèmes du plus grand poète palestinien, une voix de l\'exil et de l\'espoir.'
  },
  {
    id: '6',
    title: 'Le Prophète',
    author: 'Khalil Gibran',
    price: 14.90,
    category: 'poesie',
    image: '/books/prophete.jpg',
    description: 'Un classique intemporel de la sagesse orientale et de la poésie philosophique.'
  },
  {
    id: '7',
    title: 'Poèmes Arabes',
    author: 'Adonis',
    price: 17.50,
    category: 'poesie',
    image: '/books/poemes-arabes.jpg',
    description: 'Anthologie du maître de la poésie arabe contemporaine.'
  },
  // Histoire
  {
    id: '8',
    title: 'Histoire des Arabes',
    author: 'Albert Hourani',
    price: 28.00,
    category: 'histoire',
    image: '/books/histoire-arabes.jpg',
    description: 'La référence incontournable sur l\'histoire du monde arabe de l\'Antiquité à nos jours.'
  },
  {
    id: '9',
    title: 'Ibn Khaldoun',
    author: 'Gabriel Martinez-Gros',
    price: 24.50,
    category: 'histoire',
    image: '/books/ibn-khaldoun.jpg',
    description: 'Biographie du père de la sociologie et de l\'historiographie moderne.'
  },
  {
    id: '10',
    title: 'L\'Andalousie Arabe',
    author: 'Évariste Lévi-Provençal',
    price: 26.00,
    category: 'histoire',
    image: '/books/andalousie.jpg',
    description: 'L\'âge d\'or de la civilisation arabo-andalouse et son héritage.'
  },
  // Jeunesse
  {
    id: '11',
    title: 'Contes des Mille et Une Nuits',
    author: 'Anonyme',
    price: 15.90,
    category: 'jeunesse',
    image: '/books/mille-nuits.jpg',
    description: 'Les plus beaux contes orientaux adaptés pour les jeunes lecteurs.'
  },
  {
    id: '12',
    title: 'Sindbad le Marin',
    author: 'Adaptation jeunesse',
    price: 12.50,
    category: 'jeunesse',
    image: '/books/sindbad.jpg',
    description: 'Les aventures extraordinaires du plus célèbre navigateur des contes arabes.'
  },
  {
    id: '13',
    title: 'Aladin et la Lampe',
    author: 'Adaptation illustrée',
    price: 13.90,
    category: 'jeunesse',
    image: '/books/aladin.jpg',
    description: 'Le conte magique d\'Aladin magnifiquement illustré pour les enfants.'
  },
  // Spiritualité
  {
    id: '14',
    title: 'Mathnawî',
    author: 'Rûmî',
    price: 32.00,
    category: 'spiritualite',
    image: '/books/mathnawi.jpg',
    description: 'L\'œuvre majeure du mystique persan, un sommet de la poésie spirituelle.'
  },
  {
    id: '15',
    title: 'La Sagesse des Soufis',
    author: 'Ibn Arabi',
    price: 25.00,
    category: 'spiritualite',
    image: '/books/soufis.jpg',
    description: 'Les enseignements du plus grand maître du soufisme.'
  },
  // Art & Culture
  {
    id: '16',
    title: 'L\'Art Islamique',
    author: 'Robert Irwin',
    price: 45.00,
    category: 'art-culture',
    image: '/books/art-islamique.jpg',
    description: 'Un panorama complet de l\'art islamique à travers les siècles.'
  },
  {
    id: '17',
    title: 'Calligraphie Arabe',
    author: 'Hassan Massoudy',
    price: 38.00,
    category: 'art-culture',
    image: '/books/calligraphie.jpg',
    description: 'L\'art de la belle écriture arabe par un maître calligraphe.'
  },
  {
    id: '18',
    title: 'Architecture du Monde Arabe',
    author: 'Henri Stierlin',
    price: 42.00,
    category: 'art-culture',
    image: '/books/architecture.jpg',
    description: 'Des mosquées de Cordoue aux palais de l\'Alhambra, un voyage architectural.'
  },
]

export function getBooksByCategory(categoryId: string): Book[] {
  if (categoryId === 'all') return books
  return books.filter(book => book.category === categoryId)
}

export function searchBooks(query: string, categoryId?: string): Book[] {
  const lowerQuery = query.toLowerCase()
  let filtered = books.filter(
    book =>
      book.title.toLowerCase().includes(lowerQuery) ||
      book.author.toLowerCase().includes(lowerQuery) ||
      book.description.toLowerCase().includes(lowerQuery)
  )
  
  if (categoryId && categoryId !== 'all') {
    filtered = filtered.filter(book => book.category === categoryId)
  }
  
  return filtered
}

export function getBookById(id: string): Book | undefined {
  return books.find(book => book.id === id)
}

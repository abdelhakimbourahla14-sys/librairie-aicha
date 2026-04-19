export interface Newsletter {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  image?: string;
}

export const newsletters: Newsletter[] = [
  {
    id: 'newsletter-1',
    title: 'Conférence de Presse : Un nouveau souffle pour la Librairie Aïcha',
    date: '15 Avril 2026',
    excerpt: 'Retour sur notre conférence de presse inaugurale. Médias, auteurs et passionnés se sont réunis pour célébrer la culture bilingue.',
    content: `
      <p>La Librairie Aïcha a franchi une nouvelle étape cette semaine avec une conférence de presse mémorable qui a réuni les acteurs majeurs de la scène culturelle bilingue à Paris.</p>
      <h3>Une vision pour l'avenir</h3>
      <p>Nous avons présenté nos nouveaux projets de numérisation et nos partenariats avec des maisons d'édition au Maghreb et au Moyen-Orient. L'objectif : rendre la littérature plus accessible que jamais.</p>
      <p>Merci à tous les journalistes et partenaires présents pour leur soutien indéfectible.</p>
    `,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'newsletter-2',
    title: 'Exposition : L\'Art de la Rive sous les projecteurs',
    date: '28 Mars 2026',
    excerpt: 'Vernissage de notre nouvelle exposition d\'art contemporain. Découvrez les œuvres de Samia Rahal jusqu\'au mois prochain.',
    content: `
      <p>La galerie de la librairie s'est transformée le temps d'un soir pour accueillir le vernissage de l'exposition "Traversées" de l'artiste Samia Rahal.</p>
      <h3>Quand les couleurs racontent l'exil</h3>
      <p>Les toiles, vibrantes de couleurs et de textures, explorent le dialogue entre les deux rives de la Méditerranée. Une exposition à ne pas manquer, visible dans notre espace dédié jusqu'au 30 mai.</p>
    `,
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'newsletter-3',
    title: 'Nouveauté : Arrivée de la collection "Héritage"',
    date: '10 Avril 2026',
    excerpt: 'Nous venons de recevoir plus de 100 nouveaux titres rares. Une plongée unique dans les classiques de la littérature arabe en édition bilingue.',
    content: `
      <p>Le déballage des cartons est toujours un moment d'excitation à la librairie. Cette semaine, nous avons reçu la collection "Héritage", une sélection de textes classiques introuvables ailleurs.</p>
      <h3>Des pépites littéraires</h3>
      <p>Poésie pré-islamique, récits de voyage du Moyen-Âge... ces éditions bilingues de luxe sont désormais disponibles en rayon et sur notre boutique en ligne.</p>
    `,
    image: 'https://images.unsplash.com/photo-1578301978018-3005759f48f7?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'newsletter-4',
    title: 'Rencontre : Séance de dédicaces avec Malek Haddad',
    date: '05 Avril 2026',
    excerpt: 'Une soirée d\'échanges passionnés autour de son dernier roman. Retour en images sur ce moment fort de partage.',
    content: `
      <p>C'est une foule compacte qui s'est pressée samedi dernier pour rencontrer Malek Haddad à l'occasion de la sortie de son nouveau roman.</p>
      <h3>Dialogue avec l'auteur</h3>
      <p>Entre questions pertinentes et discussions informelles, l'auteur a partagé ses sources d'inspiration et son rapport à l'écriture bilingue. Merci à lui pour sa générosité.</p>
    `,
    image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'newsletter-5',
    title: 'Atelier : Découverte de la reliure traditionnelle',
    date: '02 Avril 2026',
    excerpt: 'Nos abonnés ont pu s\'initier à cet artisanat millénaire. Découvrez les créations réalisées lors de cette journée.',
    content: `
      <p>Savoir préserver le livre, c'est aussi savoir le construire. Notre atelier de reliure traditionnelle a remporté un franc succès.</p>
      <h3>Le geste et la matière</h3>
      <p>Cuir, papier marbré et fil de soie... les participants sont reparis avec leur propre carnet relié à la main, fiers d'avoir appris des techniques ancestrales.</p>
    `,
    image: 'https://images.unsplash.com/photo-1512485600893-b08ec1d59f1f?q=80&w=800&auto=format&fit=crop'
  }
];

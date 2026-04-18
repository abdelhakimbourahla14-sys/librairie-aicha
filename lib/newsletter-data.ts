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
    title: 'Évasion printanière : Nos coups de cœur bilingues',
    date: '15 Avril 2026',
    excerpt: 'Découvrez notre sélection de poésie bilingue pour célébrer l\'arrivée du printemps et les nouvelles parutions à ne pas manquer.',
    content: `
      <p>Chers lecteurs, chères lectrices,</p>
      <p>Le printemps s'installe doucement, apportant avec lui un souffle de renouveau dans nos rayons. Cette semaine, nous mettons à l'honneur la poésie contemporaine, ce pont fragile et magnifique entre nos deux cultures.</p>
      <h3>À la une : "Les Rives du Silence"</h3>
      <p>Une anthologie bilingue qui explore les thèmes de l'exil et de la quête d'identité avec une sensibilité rare. À lire absolument sous un cerisier en fleurs.</p>
      <h3>Nouveautés jeunesse</h3>
      <p>Les petites mains ne sont pas oubliées avec l'arrivée de nouveaux albums colorés pour apprendre l'arabe en s'amusant.</p>
      <p>Passez nous voir au 167 rue de Tolbiac pour découvrir ces trésors de vive voix !</p>
      <p>Bien amicalement,<br/>L'équipe de la Librairie Aïcha</p>
    `,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'newsletter-2',
    title: 'Rencontre littéraire : Dialogue entre les rives',
    date: '28 Mars 2026',
    excerpt: 'Retour sur notre dernière soirée débat et annonce des prochains événements culturels à la librairie.',
    content: `
      <p>Bonjour à tous,</p>
      <p>Quel plaisir de vous avoir vus si nombreux lors de notre dernière rencontre autour de la littérature maghrébine contemporaine ! Les échanges furent riches et passionnés.</p>
      <h3>Agenda culturel</h3>
      <ul>
        <li><strong>Samedi 20 Avril :</strong> Atelier de calligraphie pour adultes (sur inscription).</li>
        <li><strong>Mercredi 24 Avril :</strong> Heure du conte bilingue pour les 4-8 ans.</li>
      </ul>
      <p>Nous continuons de croire que la littérature est le plus beau des voyages. Merci de faire partie de cette aventure avec nous.</p>
      <p>À très bientôt,<br/>Aïcha</p>
    `,
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop'
  }
];

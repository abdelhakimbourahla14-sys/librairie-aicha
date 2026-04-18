"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, BookOpen, Heart, Globe, Star } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { BookCard } from '@/components/book-card'
import { Button } from '@/components/ui/button'
import { books, categories } from '@/lib/books-data'

const featuredBooks = books.slice(0, 4)

const values = [
  {
    icon: BookOpen,
    title: 'Patrimoine Littéraire',
    description: 'Une sélection pointue de la littérature arabe et maghrébine, des classiques aux voix contemporaines.',
  },
  {
    icon: Heart,
    title: 'Passion & Authenticité',
    description: 'Fondée par Hadjira Naït Bahloul, notre librairie porte en elle l\'âme de deux cultures et un hommage à sa mère.',
  },
  {
    icon: Globe,
    title: 'Pont Culturel',
    description: 'Un espace de dialogue bilingue au cœur de Paris, où les mots tissent des liens entre les deux rives.',
  },
]

const testimonials = [
  {
    name: 'Fatima B.',
    text: 'Un lieu magique qui m\'a permis de retrouver les livres de mon enfance. Merci pour cet accueil !',
    rating: 5,
  },
  {
    name: 'Pierre M.',
    text: 'La meilleure librairie pour découvrir la richesse de la littérature maghrébine. Conseils toujours pertinents.',
    rating: 5,
  },
  {
    name: 'Nadia K.',
    text: 'Enfin une librairie bilingue qui célèbre notre culture avec autant de passion et de professionnalisme.',
    rating: 5,
  },
]

export default function HomePage() {
  return (
    <>
      <Header />
      
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center pt-20">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6"
                >
                  Librairie bilingue • Paris 13e
                </motion.span>
                
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-balance">
                  Un pont littéraire entre{' '}
                  <span className="text-primary">les deux</span>{' '}
                  <span className="text-secondary">rives</span>
                </h1>
                
                <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl">
                  Découvrez la richesse de la littérature bilingue français-arabe dans un espace chaleureux, 
                  au cœur du 13e arrondissement. Poésie, romans, jeunesse — une sélection passionnée 
                  pour tous les amoureux des mots.
                </p>

                <div className="flex flex-wrap gap-4 mt-8">
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Link href="/catalogue">
                      Explorer le catalogue
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5">
                    <Link href="/a-propos">
                      Notre histoire
                    </Link>
                  </Button>
                </div>
              </motion.div>

              {/* Decorative book stack */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="hidden lg:block relative"
              >
                <div className="relative w-full aspect-square">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl" />
                  <div className="relative z-10 flex items-center justify-center h-full">
                    <div className="grid grid-cols-2 gap-4 transform rotate-3">
                      {featuredBooks.slice(0, 4).map((book, i) => (
                        <motion.div
                          key={book.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                          className="w-40 h-56 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-lg shadow-xl flex items-center justify-center"
                          style={{ transform: `rotate(${(i - 1.5) * 3}deg)` }}
                        >
                          <BookOpen className="w-12 h-12 text-primary/50" />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
                Nos Univers Littéraires
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Explorez nos différentes collections bilingues, soigneusement sélectionnées pour vous faire voyager 
                à travers la culture arabe et maghrébine.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.slice(1).map((category, index) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Link
                    href={`/catalogue?category=${category.id}`}
                    className="group block p-6 bg-card rounded-lg border border-border hover:border-primary hover:shadow-lg transition-all text-center"
                  >
                    <h3 className="font-serif font-semibold text-sm mb-1 group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {category.description}
                    </p>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Books Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
            >
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-2">
                  Sélection du Moment
                </h2>
                <p className="text-muted-foreground">
                  Nos coups de cœur et nouveautés bilingues
                </p>
              </div>
              <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary/5 w-fit">
                <Link href="/catalogue">
                  Voir tout le catalogue
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredBooks.map((book, index) => (
                <BookCard key={book.id} book={book} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-secondary/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
                Ce Qui Nous Anime
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Plus qu&apos;une librairie, un lieu de rencontre bilingue et de partage au cœur de Paris.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-card rounded-xl p-8 border border-border hover:shadow-lg transition-shadow"
                >
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
                Ils Nous Font Confiance
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Les témoignages de notre communauté de lecteurs passionnés.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-card rounded-xl p-8 border border-border"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-foreground/80 mb-4 italic leading-relaxed">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                  <p className="font-semibold text-primary">{testimonial.name}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
                Venez Nous Rendre Visite
              </h2>
              <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
                Notre librairie vous accueille au 167 Rue de Tolbiac, dans le 13e arrondissement de Paris. 
                Un thé à la menthe vous attend !
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild size="lg" variant="secondary" className="bg-background text-foreground hover:bg-background/90">
                  <Link href="/contact">
                    Nous contacter
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                  <a 
                    href="https://www.instagram.com/librairie_aicha/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    Suivez-nous sur Instagram
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, ArrowRight, Mail } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { newsletters } from '@/lib/newsletter-data'

import { NewsletterCarousel } from '@/components/newsletter-carousel'

export default function NewsletterPage() {
  return (
    <>
      <Header />
      
      <main className="min-h-screen pt-24">
        {/* Compact Hero Section */}
        <section className="relative pt-12 pb-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="font-serif text-4xl md:text-6xl font-bold mb-4 tracking-tight">
                La Newsletter <span className="text-primary italic">Aïcha</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
                Plongez au cœur de la littérature bilingue. Découvrez nos coups de cœur, 
                nos prochaines rencontres et toute l'actualité culturelle.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Featured Carousel */}
        <NewsletterCarousel />

        {/* Newsletter Grid */}
        <section className="py-20 bg-muted/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <h2 className="font-serif text-3xl font-bold">Archives & Articles</h2>
              <div className="h-px flex-1 bg-border mx-8 hidden md:block" />
              <div className="text-sm font-medium text-muted-foreground bg-background px-4 py-2 rounded-full border border-border shadow-sm">
                Explorez {newsletters.length} articles
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-12 gap-y-16">
              {newsletters.map((newsletter, index) => (
                <motion.article
                  key={newsletter.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group"
                >
                  <Link href={`/newsletter/${newsletter.id}`} className="block">
                    <div className="relative aspect-[16/9] overflow-hidden rounded-2xl mb-6">
                      <Image
                        src={newsletter.image || 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop'}
                        alt={newsletter.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                    </div>
                    
                    <div className="flex items-center gap-2 text-primary font-medium text-sm mb-3">
                      <Calendar className="w-4 h-4" />
                      {newsletter.date}
                    </div>
                    
                    <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4 group-hover:text-primary transition-colors">
                      {newsletter.title}
                    </h2>
                    
                    <p className="text-muted-foreground leading-relaxed mb-6 line-clamp-3">
                      {newsletter.excerpt}
                    </p>
                    
                    <div className="flex items-center text-primary font-semibold group/link">
                      Lire l'article
                      <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/link:translate-x-1" />
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Subscribe Section */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-primary rounded-[2rem] p-8 md:p-16 relative overflow-hidden text-primary-foreground">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -ml-32 -mb-32" />
              
              <div className="relative z-10 max-w-2xl mx-auto text-center">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-8 backdrop-blur-sm">
                  <Mail className="w-8 h-8" />
                </div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
                  Ne manquez plus aucun chapitre
                </h2>
                <p className="text-primary-foreground/80 mb-10 text-lg">
                  Inscrivez-vous à notre newsletter pour recevoir nos sélections bilingues 
                  et nos invitations directement dans votre boîte mail.
                </p>
                
                <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                  <input
                    type="email"
                    placeholder="Votre adresse email"
                    className="flex-1 px-6 py-4 rounded-xl bg-white text-foreground outline-none focus:ring-2 focus:ring-secondary transition-all"
                    required
                  />
                  <Button size="lg" variant="secondary" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-all font-bold">
                    S'abonner
                  </Button>
                </form>
                <p className="mt-4 text-xs text-primary-foreground/60">
                  En vous abonnant, vous acceptez de recevoir des emails de la Librairie Aïcha. 
                  Vous pouvez vous désabonner à tout moment.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

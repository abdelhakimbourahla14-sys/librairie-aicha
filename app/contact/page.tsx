"use client"

import { motion } from 'framer-motion'
import { MapPin, Clock, Phone, Mail, Instagram, ExternalLink } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ContactForm } from '@/components/contact-form'

const contactInfo = [
  {
    icon: MapPin,
    title: 'Adresse',
    content: '116 Avenue d\'Italie\n75013 Paris, France',
    link: 'https://maps.google.com/?q=116+Avenue+d%27Italie+75013+Paris',
  },
  {
    icon: Clock,
    title: 'Horaires',
    content: 'Lun - Sam: 10h00 - 19h00\nDimanche: Fermé',
  },
  {
    icon: Phone,
    title: 'Téléphone',
    content: '+33 1 XX XX XX XX',
    link: 'tel:+33100000000',
  },
  {
    icon: Mail,
    title: 'Email',
    content: 'contact@librairieaicha.fr',
    link: 'mailto:contact@librairieaicha.fr',
  },
]

const socialLinks = [
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/librairieaicha/',
    icon: Instagram,
  },
]

export default function ContactPage() {
  return (
    <>
      <Header />
      
      <main className="min-h-screen pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
                Contactez-nous
              </h1>
              <p className="text-muted-foreground text-lg">
                Une question, une commande spéciale ou simplement l&apos;envie de nous dire bonjour ? 
                Nous serions ravis d&apos;échanger avec vous.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-12 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="font-serif text-2xl md:text-3xl font-bold mb-8">
                  Venez nous voir
                </h2>

                <div className="space-y-6 mb-10">
                  {contactInfo.map((info, index) => (
                    <motion.div
                      key={info.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="flex gap-4"
                    >
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <info.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{info.title}</h3>
                        {info.link ? (
                          <a 
                            href={info.link}
                            target={info.link.startsWith('http') ? '_blank' : undefined}
                            rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="text-muted-foreground hover:text-primary transition-colors whitespace-pre-line"
                          >
                            {info.content}
                            {info.link.startsWith('http') && (
                              <ExternalLink className="w-3 h-3 inline ml-1" />
                            )}
                          </a>
                        ) : (
                          <p className="text-muted-foreground whitespace-pre-line">{info.content}</p>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Social Links */}
                <div className="mb-10">
                  <h3 className="font-semibold mb-4">Suivez-nous</h3>
                  <div className="flex gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-full bg-card border border-border hover:border-primary hover:bg-primary/5 flex items-center justify-center transition-all"
                        aria-label={social.name}
                      >
                        <social.icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Map Placeholder */}
                <div className="rounded-xl overflow-hidden border border-border">
                  <div className="aspect-video bg-muted flex items-center justify-center">
                    <div className="text-center p-4">
                      <MapPin className="w-12 h-12 text-primary/30 mx-auto mb-2" />
                      <p className="text-muted-foreground text-sm">
                        116 Avenue d&apos;Italie, 75013 Paris
                      </p>
                      <a
                        href="https://maps.google.com/?q=116+Avenue+d%27Italie+75013+Paris"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary text-sm hover:underline inline-flex items-center gap-1 mt-2"
                      >
                        Ouvrir dans Google Maps
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="bg-card rounded-2xl border border-border p-6 md:p-8">
                  <h2 className="font-serif text-2xl md:text-3xl font-bold mb-2">
                    Envoyez-nous un message
                  </h2>
                  <p className="text-muted-foreground mb-8">
                    Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais.
                  </p>
                  <ContactForm />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ Teaser */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4">
                Questions Fréquentes
              </h2>
              <div className="grid md:grid-cols-2 gap-6 mt-8 text-left">
                <div className="bg-card rounded-xl p-6 border border-border">
                  <h3 className="font-semibold mb-2">Livrez-vous en dehors de Paris ?</h3>
                  <p className="text-muted-foreground text-sm">
                    Oui, nous expédions dans toute la France métropolitaine. Les frais de port varient 
                    selon le poids et la destination.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-6 border border-border">
                  <h3 className="font-semibold mb-2">Puis-je commander un livre spécifique ?</h3>
                  <p className="text-muted-foreground text-sm">
                    Absolument ! Contactez-nous avec les détails du livre et nous ferons notre possible 
                    pour le trouver.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-6 border border-border">
                  <h3 className="font-semibold mb-2">Organisez-vous des événements ?</h3>
                  <p className="text-muted-foreground text-sm">
                    Oui, nous organisons régulièrement des lectures, rencontres d&apos;auteurs et ateliers. 
                    Suivez-nous sur Instagram pour les annonces !
                  </p>
                </div>
                <div className="bg-card rounded-xl p-6 border border-border">
                  <h3 className="font-semibold mb-2">Acceptez-vous les retours ?</h3>
                  <p className="text-muted-foreground text-sm">
                    Les livres peuvent être retournés dans les 14 jours suivant l&apos;achat, 
                    en parfait état et avec le ticket de caisse.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

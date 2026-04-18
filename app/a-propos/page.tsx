"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Quote, Heart, BookOpen, Users, Award } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'

const timeline = [
  {
    year: '2024',
    title: 'La Naissance d\'un Rêve',
    description: 'Hadjira Naït Bahloul ouvre sa librairie bilingue au cœur du 13e arrondissement de Paris, portée par sa passion pour la littérature et son désir de déconstruire les clichés sur la langue arabe.',
  },
  {
    year: '2024',
    title: 'Événements Culturels',
    description: 'Lancement des soirées lectures, rencontres d\'auteurs et ateliers qui font très vite de la librairie un véritable lieu de vie culturelle et d\'échanges.',
  },
  {
    year: '2025',
    title: 'Les Corsaires Associés',
    description: 'La librairie est mise en avant et rejoint le réseau des Corsaires Associés, renforçant sa mission de promotion de la culture en France.',
  },
  {
    year: '2026',
    title: 'Reconnaissance et Soutien',
    description: 'La librairie reçoit le soutien massif de la communauté à travers une campagne Ulule réussie qui permet de soutenir le projet et d\'agrandir la collection.',
  },
  {
    year: '2026',
    title: 'Expansion Numérique',
    description: 'Lancement de la boutique en ligne pour permettre aux lecteurs de toute la France et au-delà de découvrir notre sélection bilingue.',
  },
]

const stats = [
  { number: '2000+', label: 'Références', icon: BookOpen },
  { number: '500+', label: 'Clients fidèles', icon: Users },
  { number: '50+', label: 'Événements organisés', icon: Award },
  { number: '1', label: 'Passion partagée', icon: Heart },
]

export default function AboutPage() {
  return (
    <>
      <Header />
      
      <main className="min-h-screen pt-20">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
                Notre Histoire
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Une femme, une passion,{' '}
                <span className="text-primary">deux cultures</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                La Librairie Aïcha est née d&apos;un rêve : créer une librairie bilingue (français-arabe) où la littérature 
                pourrait rayonner au cœur de Paris pour déconstruire les clichés. Un pont entre deux mondes, 
                une invitation au voyage à travers les mots.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Quote Section */}
        <section className="py-16 bg-secondary/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.blockquote
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <Quote className="absolute -top-4 -left-4 w-16 h-16 text-primary/20" />
              <p className="font-serif text-2xl md:text-3xl text-foreground/90 leading-relaxed italic pl-8">
                &ldquo;Chaque livre que je propose est une fenêtre ouverte sur un monde que j&apos;aime 
                profondément. Mon objectif est de partager cette richesse avec tous ceux qui 
                franchissent ma porte.&rdquo;
              </p>
              <footer className="mt-6 pl-8">
                <p className="font-semibold text-primary">Hadjira Naït Bahloul</p>
                <p className="text-sm text-muted-foreground">Fondatrice de la Librairie Aïcha</p>
              </footer>
            </motion.blockquote>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
                  L&apos;Histoire d&apos;une Entrepreneure
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Née en Algérie à Khemis Miliana, Hadjira a grandi entourée de livres et de poésie. Arrivée en France 
                    pour ses études, elle n&apos;a jamais oublié la richesse de la littérature qui l&apos;a 
                    bercée enfant. Le nom "Aïcha" est d&apos;ailleurs un double hommage très personnel : à sa mère, et à l&apos;épouse du Prophète, figures de savoir et de transmission.
                  </p>
                  <p>
                    Après un parcours de formation à l&apos;entrepreneuriat, elle décide de suivre son 
                    cœur et de créer un lieu où les cultures se rencontrent, où les histoires s&apos;échangent, 
                    où chaque visiteur peut découvrir une part de l&apos;âme arabe à travers ses mots.
                  </p>
                  <p>
                    En mars 2024, la Librairie Aïcha ouvre officiellement ses portes 
                    au 167 Rue de Tolbiac. Rapidement, elle devient un point de repère pour la 
                    vie de quartier et les amoureux de la littérature venus de toute la région.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="aspect-[4/5] bg-gradient-to-br from-primary/30 to-secondary/30 rounded-2xl overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <BookOpen className="w-20 h-20 text-primary/40 mx-auto mb-4" />
                      <p className="text-primary/60 font-serif text-lg">Espace accueillant</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <stat.icon className="w-8 h-8 mx-auto mb-3 opacity-80" />
                  <p className="font-serif text-3xl md:text-4xl font-bold">{stat.number}</p>
                  <p className="text-primary-foreground/80 text-sm mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
                Notre Parcours
              </h2>
              <p className="text-muted-foreground">
                Les étapes clés qui ont façonné la Librairie Aïcha.
              </p>
            </motion.div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

              {timeline.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative pl-12 md:pl-0 mb-12 md:w-1/2 ${
                    index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:ml-auto md:pl-12'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-0 md:left-auto ${
                    index % 2 === 0 ? 'md:right-0 md:translate-x-1/2' : 'md:left-0 md:-translate-x-1/2'
                  } w-8 h-8 bg-primary rounded-full flex items-center justify-center`}>
                    <div className="w-3 h-3 bg-primary-foreground rounded-full" />
                  </div>
                  
                  <div className={`bg-card rounded-xl p-6 border border-border ${
                    index % 2 === 0 ? 'md:mr-4' : 'md:ml-4'
                  }`}>
                    <span className="text-primary font-serif font-bold text-xl">{item.year}</span>
                    <h3 className="font-semibold mt-2 mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
                Notre Mission
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Promouvoir la littérature arabe et maghrébine en France, et créer un espace de dialogue 
                interculturel avec une forte démarche éducative et militante pour la transmission. 
                Grâce à notre sélection d&apos;ouvrages bilingues pour enfants, d&apos;abécédaires et de jeux éducatifs, 
                nous offrons à chaque visiteur une expérience unique de découverte littéraire. Nous croyons au pouvoir des livres pour rapprocher les peuples et enrichir les esprits.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Link href="/catalogue">
                    Découvrir nos livres
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary/5">
                  <Link href="/contact">
                    Nous rendre visite
                  </Link>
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
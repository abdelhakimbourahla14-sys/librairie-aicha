"use client"

import { useState, useMemo, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { BoutiqueCard } from '@/components/boutique-card'
import { BoutiqueMegaMenu } from '@/components/boutique-mega-menu'
import { boutiqueProducts, searchBoutiqueProducts } from '@/lib/boutique-data'
import { Store } from 'lucide-react'

function BoutiqueContent() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get('category') || 'all'
  
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)

  const filteredProducts = useMemo(() => {
    if (searchQuery) {
      return searchBoutiqueProducts(searchQuery, selectedCategory)
    }
    if (selectedCategory === 'all') {
      return boutiqueProducts
    }
    return boutiqueProducts.filter(p => p.category === selectedCategory)
  }, [searchQuery, selectedCategory])

  return (
    <>
      <Header />
      
      <main className="min-h-screen pt-20 md:pt-24 bg-background">
        <BoutiqueMegaMenu 
          searchQuery={searchQuery}
          onSearch={(val) => {
            setSearchQuery(val)
            setSelectedCategory('all') // Reset root category when sub-searching
          }} 
        />

        {/* Hero title context for seo and structure if needed, or remove it since MegaMenu is very prominent */}
        <div className="py-8 bg-gradient-to-bl from-primary/5 via-background to-secondary/5 border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-serif text-3xl md:text-4xl font-bold mb-2 text-primary">
              L'Artisanat & L'Édition du Monde Arabe
            </h1>
            <p className="text-muted-foreground">
              Découvrez notre sélection exclusive : livres, décors, senteurs et manuscrits.
            </p>
          </div>
        </div>

        {/* Products Grid */}
        <section className="py-12 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Results count */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-8"
            >
              <p className="text-muted-foreground">
                {filteredProducts.length} {filteredProducts.length > 1 ? 'articles trouvés' : 'article trouvé'}
                {searchQuery && ` pour "${searchQuery}"`}
              </p>
            </motion.div>

            {filteredProducts.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
              >
                <AnimatePresence>
                  {filteredProducts.map((product, index) => (
                    <BoutiqueCard key={product.id} product={product} index={index} />
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-16"
              >
                <Store className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="font-serif text-xl font-semibold mb-2">
                  Aucun article trouvé
                </h3>
                <p className="text-muted-foreground">
                  Essayez de modifier vos critères de recherche ou explorez une autre catégorie.
                </p>
              </motion.div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default function BoutiquePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    }>
      <BoutiqueContent />
    </Suspense>
  )
}

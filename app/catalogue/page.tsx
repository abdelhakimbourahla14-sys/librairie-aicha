"use client"

import { useState, useMemo, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { BookCard } from '@/components/book-card'
import { SearchBar } from '@/components/search-bar'
import { books, searchBooks } from '@/lib/books-data'
import { BookOpen } from 'lucide-react'

function CatalogueContent() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get('category') || 'all'
  
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)

  const filteredBooks = useMemo(() => {
    if (searchQuery) {
      return searchBooks(searchQuery, selectedCategory)
    }
    if (selectedCategory === 'all') {
      return books
    }
    return books.filter(book => book.category === selectedCategory)
  }, [searchQuery, selectedCategory])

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
              className="text-center mb-12"
            >
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
                Notre Catalogue
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Parcourez notre sélection d&apos;ouvrages bilingues et de littérature maghrébine. 
                Retrouvez en boutique plus de 2000 références soigneusement choisies par Hadjira 
                pour célébrer la richesse des deux cultures.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="max-w-3xl mx-auto"
            >
              <SearchBar
                onSearch={setSearchQuery}
                onCategoryChange={setSelectedCategory}
                selectedCategory={selectedCategory}
              />
            </motion.div>
          </div>
        </section>

        {/* Books Grid */}
        <section className="py-12 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Results count */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-8"
            >
              <p className="text-muted-foreground">
                {filteredBooks.length} {filteredBooks.length > 1 ? 'livres trouvés' : 'livre trouvé'}
                {searchQuery && ` pour "${searchQuery}"`}
              </p>
            </motion.div>

            {filteredBooks.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
              >
                {filteredBooks.map((book, index) => (
                  <BookCard key={book.id} book={book} index={index} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-16"
              >
                <BookOpen className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="font-serif text-xl font-semibold mb-2">
                  Aucun livre trouvé
                </h3>
                <p className="text-muted-foreground">
                  Essayez de modifier vos critères de recherche ou passez nous voir au 167 Rue de Tolbiac.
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

export default function CataloguePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    }>
      <CatalogueContent />
    </Suspense>
  )
}
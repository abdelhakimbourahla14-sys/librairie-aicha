"use client"

import { motion } from 'framer-motion'
import { ShoppingBag, BookOpen } from 'lucide-react'
import { useCart, type Book } from '@/context/cart-context'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

interface BookCardProps {
  book: Book
  index?: number
}

export function BookCard({ book, index = 0 }: BookCardProps) {
  const { addToCart } = useCart()

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group bg-card rounded-lg border border-border overflow-hidden transition-shadow hover:shadow-xl"
    >
      {/* Book Cover */}
      <div className="relative aspect-[3/4] bg-muted overflow-hidden">
        <Image
          src={book.image}
          alt={book.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.style.display = 'none'
          }}
        />
        {/* Fallback placeholder */}
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
          <BookOpen className="w-12 h-12 text-primary/40" />
        </div>
        
        {/* Quick add overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-foreground/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Button
            onClick={() => addToCart(book)}
            className="bg-background text-foreground hover:bg-primary hover:text-primary-foreground"
          >
            <ShoppingBag className="w-4 h-4 mr-2" />
            Ajouter
          </Button>
        </motion.div>
      </div>

      {/* Book Info */}
      <div className="p-4">
        <p className="text-xs text-primary font-medium uppercase tracking-wide mb-1">
          {book.category.replace(/-/g, ' ')}
        </p>
        <h3 className="font-serif text-lg font-semibold line-clamp-2 mb-1 group-hover:text-primary transition-colors">
          {book.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{book.description}</p>
        
        <div className="flex items-center justify-between">
          <span className="font-serif text-lg font-bold text-primary">
            {book.price.toFixed(2)} €
          </span>
          <Button
            size="sm"
            variant="outline"
            onClick={() => addToCart(book)}
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <ShoppingBag className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </motion.article>
  )
}

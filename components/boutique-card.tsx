"use client"

import { motion } from 'framer-motion'
import { ShoppingBag, PackageX } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/context/cart-context'
import type { BoutiqueProduct } from '@/lib/boutique-data'

interface BoutiqueCardProps {
  product: BoutiqueProduct
  index?: number
}

export function BoutiqueCard({ product, index = 0 }: BoutiqueCardProps) {
  const { addToCart } = useCart()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    // Adapt the BoutiqueProduct into what the CartContext expects (Book)
    addToCart({
      id: product.id,
      title: product.title,
      author: "", // Required by Book interface but not relevant for all boutique items
      price: product.price,
      category: product.category,
      image: product.image,
      description: product.description,
    })
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.5) }}
      whileHover={{ y: -6 }}
      className="group bg-card rounded-xl border border-border overflow-hidden transition-shadow hover:shadow-xl flex flex-col relative"
    >
      <Link href={`/boutique/${product.id}`} className="absolute inset-0 z-10">
        <span className="sr-only">Voir les détails de {product.title}</span>
      </Link>

      {/* Product Image */}
      <div className="relative aspect-square bg-muted overflow-hidden">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            unoptimized
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
            <ShoppingBag className="w-12 h-12 text-primary/30" />
          </div>
        )}

        {/* Out of stock badge */}
        {!product.inStock && (
          <div className="absolute top-2 left-2 z-20 bg-destructive/90 text-white text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1">
            <PackageX className="w-3 h-3" />
            Épuisé
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-serif text-sm font-semibold line-clamp-2 mb-2 group-hover:text-primary transition-colors flex-1">
          {product.title}
        </h3>

        <div className="flex items-center justify-between mt-auto pt-2 border-t border-border relative z-20">
          <span className="font-serif text-base font-bold text-primary">
            {product.price.toFixed(2)} €
          </span>
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-full font-medium transition-colors border ${
              product.inStock
                ? 'border-primary text-primary hover:bg-primary hover:text-primary-foreground'
                : 'border-muted-foreground text-muted-foreground cursor-not-allowed opacity-60'
            }`}
          >
            <ShoppingBag className="w-3 h-3" />
            {product.inStock ? 'Commander' : 'Indisponible'}
          </button>
        </div>
      </div>
    </motion.article>
  )
}

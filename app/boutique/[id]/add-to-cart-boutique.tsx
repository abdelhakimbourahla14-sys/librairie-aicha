"use client"

import { Button } from '@/components/ui/button'
import { ShoppingBag, Check } from 'lucide-react'
import { useCart } from '@/context/cart-context'
import type { BoutiqueProduct } from '@/lib/boutique-data'

export function AddToCartBoutique({ product }: { product: BoutiqueProduct }) {
  const { addToCart, items } = useCart()
  
  const inCart = items.some(item => item.id === product.id)

  const handleAddToCart = () => {
    if(!product.inStock) return;
    addToCart({
      id: product.id,
      title: product.title,
      author: "", 
      price: product.price,
      category: product.category,
      image: product.image,
      description: product.description,
    })
  }

  return (
    <Button
      size="lg"
      className="w-full sm:w-auto text-lg px-8 h-12"
      disabled={!product.inStock}
      onClick={handleAddToCart}
    >
      {inCart ? (
        <>
          <Check className="mr-2 w-5 h-5" />
          Ajouté au panier
        </>
      ) : (
        <>
          <ShoppingBag className="mr-2 w-5 h-5" />
          {product.inStock ? "Ajouter au panier" : "Indisponible"}
        </>
      )}
    </Button>
  )
}

import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ShoppingBag, Truck, ShieldCheck, Check } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { boutiqueProducts } from '@/lib/boutique-data'
import { AddToCartBoutique } from './add-to-cart-boutique'

export default async function BoutiqueProductPage(
  props: { params: Promise<{ id: string }> }
) {
  const params = await props.params;
  const product = boutiqueProducts.find((p) => String(p.id) === String(params.id))

  if (!product) {
    notFound()
  }

  return (
    <>
      <Header />
      
      <main className="min-h-screen pt-24 pb-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Back button */}
          <Link 
            href="/boutique" 
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour à la boutique
          </Link>

          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              
              {/* Product Image Section */}
              <div className="relative aspect-square md:aspect-auto md:h-full min-h-[400px] bg-muted/30 p-8 flex items-center justify-center">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain p-8"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                    unoptimized
                  />
                ) : (
                  <ShoppingBag className="w-24 h-24 text-muted-foreground/20" />
                )}
                
                {/* Out of stock badge over the image locally */}
                {!product.inStock && (
                  <div className="absolute top-4 left-4 bg-destructive text-destructive-foreground px-3 py-1 rounded-full text-sm font-medium">
                    Épuisé
                  </div>
                )}
              </div>

              {/* Product Info Section */}
              <div className="p-8 md:py-12 flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-sm font-medium bg-[#007873]/10 text-[#007873] px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                  {product.title}
                </h1>

                <div className="text-3xl font-bold text-primary mb-6">
                  {product.price.toFixed(2)} €
                </div>

                {product.description && (
                  <div className="prose prose-sm sm:prose-base dark:prose-invert mb-8 text-muted-foreground" dangerouslySetInnerHTML={{ __html: product.description }} />
                )}

                <div className="mt-8 space-y-6 flex-grow">
                  <AddToCartBoutique product={product} />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-border">
                    <div className="flex items-start gap-3">
                      <Truck className="w-5 h-5 text-primary mt-1" />
                      <div>
                        <h4 className="font-medium text-sm">Livraison</h4>
                        <p className="text-sm text-muted-foreground">Livraison standard sous 3-5 jours ouvrés</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <ShieldCheck className="w-5 h-5 text-primary mt-1" />
                      <div>
                        <h4 className="font-medium text-sm">Paiement Sécurisé</h4>
                        <p className="text-sm text-muted-foreground">Transactions cryptées et sécurisées</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </>
  )
}

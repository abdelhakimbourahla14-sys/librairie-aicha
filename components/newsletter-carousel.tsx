"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Calendar, ArrowRight, BookOpen } from "lucide-react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { Button } from "@/components/ui/button"
import { newsletters } from "@/lib/newsletter-data"
import { cn } from "@/lib/utils"

export function NewsletterCarousel() {
  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)
  const [count, setCount] = React.useState(0)

  React.useEffect(() => {
    if (!api) {
      return
    }

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap())

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap())
    })
  }, [api])

  return (
    <section className="relative py-12 group">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Carousel setApi={setApi} className="w-full relative px-4 md:px-0" opts={{ loop: true }}>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                À la <span className="text-primary">Une</span>
              </h2>
              <p className="text-muted-foreground mt-2">Dernières actualités littéraires & culturelles</p>
            </div>
          </div>

          <CarouselContent className="-ml-4">
            {newsletters.map((newsletter, index) => (
              <CarouselItem key={newsletter.id} className="pl-4 md:basis-1/2 lg:basis-2/3">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.4 }}
                  className="relative h-[400px] md:h-[500px] rounded-[2.5rem] overflow-hidden shadow-2xl group/card"
                >
                  {/* Background Image with Gradient Overlay */}
                  <Image
                    src={newsletter.image || "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1200&auto=format&fit=crop"}
                    alt={newsletter.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover/card:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-500 group-hover/card:opacity-95" />
                  
                  {/* Content Overlay */}
                  <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 bg-primary/90 text-primary-foreground text-xs font-bold uppercase tracking-wider rounded-lg backdrop-blur-sm">
                          Édition Spéciale
                        </span>
                        <div className="flex items-center gap-1.5 text-white/80 text-sm font-medium">
                          <Calendar className="w-4 h-4" />
                          {newsletter.date}
                        </div>
                      </div>

                      <h3 className="font-serif text-3xl md:text-5xl font-bold text-white mb-6 leading-tight max-w-2xl group-hover/card:text-primary transition-colors duration-300">
                        {newsletter.title}
                      </h3>

                      <p className="text-white/70 text-lg mb-8 line-clamp-2 max-w-xl font-light leading-relaxed">
                        {newsletter.excerpt}
                      </p>

                      <div className="flex items-center gap-4">
                        <Button asChild size="lg" className="rounded-xl group/btn bg-white text-black hover:bg-primary hover:text-white transition-all duration-300 shadow-xl">
                          <Link href={`/newsletter/${newsletter.id}`} className="flex items-center">
                            Découvrir l'article
                            <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover/btn:translate-x-1" />
                          </Link>
                        </Button>
                        <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white backdrop-blur-sm hover:bg-white hover:text-black transition-colors duration-300 cursor-pointer">
                          <BookOpen className="w-5 h-5" />
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Glass Decorator */}
                  <div className="absolute top-8 right-8 w-24 h-24 bg-white/5 rounded-full blur-2xl pointer-events-none group-hover/card:bg-primary/20 transition-colors duration-500" />
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Side Navigation Arrows - Glass Style */}
          <div className="hidden md:block">
            <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 h-14 w-14 rounded-full border-white/20 bg-black/20 text-white backdrop-blur-md hover:bg-black/40 hover:scale-110 transition-all duration-300 z-30" />
            <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 h-14 w-14 rounded-full border-white/20 bg-black/20 text-white backdrop-blur-md hover:bg-black/40 hover:scale-110 transition-all duration-300 z-30" />
          </div>
        </Carousel>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              onClick={() => api?.scrollTo(i)}
              className={cn(
                "h-1.5 transition-all duration-500 rounded-full",
                current === i ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
              )}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

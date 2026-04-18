import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Calendar, Share2, Facebook, Twitter, Mail } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { newsletters } from '@/lib/newsletter-data'

export default async function NewsletterDetailPage(
  props: { params: Promise<{ id: string }> }
) {
  const params = await props.params;
  const article = newsletters.find((n) => n.id === params.id)

  if (!article) {
    notFound()
  }

  return (
    <>
      <Header />
      
      <main className="min-h-screen pt-24 pb-20">
        <article>
          {/* Header Section */}
          <header className="py-12 md:py-20 bg-muted/30 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-50" />
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <Link 
                href="/newsletter" 
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8 group"
              >
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                Retour aux articles
              </Link>
              
              <div className="flex items-center gap-2 text-primary font-medium text-sm mb-4">
                <Calendar className="w-4 h-4" />
                {article.date}
              </div>
              
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
                {article.title}
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed italic border-l-4 border-primary/20 pl-6 mb-8">
                {article.excerpt}
              </p>
            </div>
          </header>

          {/* Featured Image */}
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 md:-mt-16 relative z-20">
            <div className="relative aspect-[21/9] rounded-[2rem] overflow-hidden shadow-2xl">
              <Image
                src={article.image || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=1200&auto=format&fit=crop'}
                alt={article.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Content Section */}
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
            <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
              {/* Sidebar / Social Share */}
              <aside className="md:w-12 flex md:flex-col gap-4 order-2 md:order-1">
                <div className="sticky top-32 flex md:flex-col gap-4">
                  <span className="hidden md:block text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-2">Partager</span>
                  <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all">
                    <Facebook className="w-4 h-4" />
                  </button>
                  <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all">
                    <Twitter className="w-4 h-4" />
                  </button>
                  <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all">
                    <Mail className="w-4 h-4" />
                  </button>
                  <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </aside>

              {/* Main Text */}
              <div className="flex-1 order-1 md:order-2">
                <div 
                  className="prose prose-lg prose-primary max-w-none 
                    prose-headings:font-serif prose-headings:font-bold
                    prose-p:text-muted-foreground prose-p:leading-relaxed
                    prose-li:text-muted-foreground
                    prose-strong:text-foreground
                    prose-h3:text-2xl prose-h3:mt-12 prose-h3:mb-6"
                  dangerouslySetInnerHTML={{ __html: article.content }} 
                />
                
                <div className="mt-16 pt-12 border-t border-border flex items-center justify-between">
                  <div>
                    <h4 className="font-serif text-lg font-bold mb-1">L'équipe de la Librairie Aïcha</h4>
                    <p className="text-sm text-muted-foreground">Passionnés de littérature bilingue depuis 2024</p>
                  </div>
                  <div className="flex gap-4">
                    {/* Placeholder for author image if needed */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Next Articles CTA */}
        <section className="bg-muted/30 py-20 border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-serif text-3xl font-bold mb-8">Plus d'articles à découvrir</h2>
            <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5">
              <Link href="/newsletter">
                Voir tous les articles
                <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

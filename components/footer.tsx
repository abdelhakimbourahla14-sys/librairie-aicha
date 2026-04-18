"use client"

import Link from 'next/link'
import { Instagram, Mail, MapPin, Clock } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl font-bold text-primary-foreground">
                Librairie Aïcha
              </span>
            </Link>
            <p className="mt-4 text-secondary-foreground/80 text-sm leading-relaxed">
              Un pont littéraire bilingue entre deux rives. 
              Votre librairie spécialisée en littérature bilingue français-arabe depuis 2024.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://www.instagram.com/librairie_aicha/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-secondary-foreground/10 hover:bg-secondary-foreground/20 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <span className="sr-only">Instagram</span>
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="mailto:contact@librairie-aicha.com"
                className="w-10 h-10 rounded-full bg-secondary-foreground/10 hover:bg-secondary-foreground/20 flex items-center justify-center transition-colors"
                aria-label="Email"
              >
                <span className="sr-only">Email</span>
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Navigation</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors text-sm">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/boutique" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors text-sm">
                  Boutique
                </Link>
              </li>
              <li>
                <Link href="/newsletter" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors text-sm">
                  Newsletter
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors text-sm">
                  À Propos
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Catégories</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/boutique?category=litterature" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors text-sm">
                  Littérature
                </Link>
              </li>
              <li>
                <Link href="/boutique?category=arts" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors text-sm">
                  Arts
                </Link>
              </li>
              <li>
                <Link href="/boutique?category=histoire" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors text-sm">
                  Histoire
                </Link>
              </li>
              <li>
                <Link href="/boutique?category=jeunesse" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors text-sm">
                  Jeunesse
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-secondary-foreground/60" />
                <span className="text-secondary-foreground/80 text-sm">
                  167 Rue de Tolbiac<br />
                  75013 Paris, France
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 mt-0.5 flex-shrink-0 text-secondary-foreground/60" />
                <span className="text-secondary-foreground/80 text-sm">
                  Mar - Sam: 11h - 19h<br />
                  Dim - Lun: Fermé
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-secondary-foreground/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-secondary-foreground/60 text-sm">
              © {new Date().getFullYear()} Librairie Aïcha. Tous droits réservés.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/mentions-legales" className="text-secondary-foreground/60 hover:text-secondary-foreground transition-colors text-sm">
                Mentions légales
              </Link>
              <Link href="/politique-confidentialite" className="text-secondary-foreground/60 hover:text-secondary-foreground transition-colors text-sm">
                Confidentialité
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, MapPin, User, Heart, ShoppingCart, Search } from 'lucide-react'

// Les données du menu basées sur les références
export const megaMenuData = [
  {
    title: 'ADULTE',
    columns: [
      {
        title: 'Nos Livres',
        links: ['Livres en arabe', 'Livres en français', 'Livres bilingues', 'Livres économiques', 'Livres sociologiques']
      },
      {
        title: 'Apprentissage',
        links: ["J'apprends l'arabe"]
      },
      {
        title: 'Culture',
        links: ['Culture du monde berbère']
      }
    ]
  },
  {
    title: 'JEUNESSE',
    columns: [
      {
        title: 'Nos Livres',
        links: ['Livres en arabe', 'Livres en français', 'Livres bilingues', 'Livres économiques', 'Livres sociologiques']
      },
      {
        title: "J'apprends l'arabe",
        links: ['Manuels', 'Cahiers', 'Jeux', 'Livres']
      },
      {
        title: 'Culture',
        links: ['Culture du monde berbère']
      }
    ]
  },
  {
    title: 'MAISON & DÉCORATION',
    columns: [
      {
        title: "Rituels de beauté",
        links: ["Rituels de la nigelle d'Orient", "Rituels de la grenade", "Rituels du hammam", "Rituels de l'argan", "Rituels de la rose", "Rituels du jasmin", "Rituels du neroli de capri"]
      },
      {
        title: "Décoration",
        links: ["Astrolabes", "Art de la table", "Bougies"]
      },
      {
        title: "Bijoux & accessoires",
        links: ["Bijoux"]
      },
      {
        title: "Thés & Infusions",
        links: []
      }
    ]
  },
  {
    title: 'PAPETERIE, LOISIRS & MUSIQUE',
    columns: [
      {
        title: "Papeterie",
        links: ["Carnets", "Stylos", "Marques-pages"]
      },
      {
        title: "Musique",
        links: ["CDs", "Vinyles", "Instruments"]
      }
    ]
  },
  {
    title: 'NOS SÉLECTIONS',
    columns: [
      {
        title: "Nouveautés",
        links: []
      },
      {
        title: "Coups de cœur",
        links: []
      }
    ]
  }
]

interface MegaMenuProps {
  onSearch: (query: string) => void;
  searchQuery: string;
}

export function BoutiqueMegaMenu({ onSearch, searchQuery }: MegaMenuProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [localSearch, setLocalSearch] = useState(searchQuery)

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(localSearch)
  }

  const handleSubCategoryClick = (subCat: string) => {
    onSearch(subCat) // Filter by textual search for this subcat
    setActiveCategory(null) // Close mega menu
  }

  return (
    <div className="w-full relative z-40">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-3 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-4 justify-between">
          
          {/* Logo Placeholder (similar to IMA for visual coherence, or keep it text) */}
          <div className="flex flex-col text-left mr-8 shrink-0">
            <span className="font-bold text-lg md:text-xl leading-tight">LA LIBRAIRIE</span>
            <span className="font-bold text-lg md:text-xl leading-tight">BOUTIQUE</span>
          </div>

          {/* Search Bar matching the mockup */}
          <div className="flex-1 w-full max-w-2xl flex items-center gap-4">
            <form onSubmit={handleSearchSubmit} className="relative flex-1">
              <input 
                type="text" 
                placeholder="Rechercher..." 
                className="w-full py-2.5 pl-4 pr-12 text-black focus:outline-none"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-primary">
                <Search className="w-5 h-5 font-bold" />
              </button>
            </form>
            <button className="text-sm font-medium whitespace-nowrap hover:underline hidden lg:block">
              Recherche avancée
            </button>
          </div>

          {/* Icons matching the mockup */}
          <div className="flex items-center gap-4 lg:gap-6 shrink-0 text-white mt-4 md:mt-0">
            <button className="hover:opacity-80 transition-opacity"><MapPin className="w-6 h-6" strokeWidth={1.5} /></button>
            <div className="w-px h-6 bg-white/30 hidden md:block"></div>
            <button className="hover:opacity-80 transition-opacity"><User className="w-6 h-6" strokeWidth={1.5} /></button>
            <div className="w-px h-6 bg-white/30 hidden md:block"></div>
            <button className="hover:opacity-80 transition-opacity relative">
              <Heart className="w-6 h-6" strokeWidth={1.5} />
              <span className="absolute -top-2 -right-2 bg-[#d4a373] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
            </button>
            <div className="w-px h-6 bg-white/30 hidden md:block"></div>
            <button className="hover:opacity-80 transition-opacity relative">
              <ShoppingCart className="w-6 h-6" strokeWidth={1.5} />
              <span className="absolute -top-2 -right-2 bg-[#d4a373] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
            </button>
          </div>

        </div>
      </div>

      {/* Horizontal Menu Bar */}
      <div className="bg-white border-b shadow-sm relative">
        <div className="max-w-7xl mx-auto flex items-center justify-center overflow-x-auto no-scrollbar">
          {megaMenuData.map((menu) => (
            <div 
              key={menu.title}
              className="group"
              onMouseEnter={() => setActiveCategory(menu.title)}
              onMouseLeave={() => setActiveCategory(null)}
            >
              <button 
                className="flex items-center gap-1.5 px-4 md:px-6 py-4 text-sm font-medium whitespace-nowrap border-b-4 border-transparent hover:border-primary hover:text-primary transition-colors"
                onClick={() => setActiveCategory(activeCategory === menu.title ? null : menu.title)}
              >
                {menu.title}
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </button>

              {/* Mega Menu Dropdown */}
              <AnimatePresence>
                {activeCategory === menu.title && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 right-0 top-full bg-[#fdfdfd] border-b shadow-lg border-t-2 border-primary px-8 py-8"
                  >
                    <div className="max-w-7xl mx-auto flex gap-12 overflow-x-auto no-scrollbar pb-4 items-start justify-center">
                      {menu.columns.map((col, idx) => (
                        <div key={idx} className="min-w-[200px] flex-shrink-0 flex flex-col gap-3">
                          <h4 className="font-bold text-foreground text-sm border-b border-border/50 pb-2 mb-2">
                            {col.title}
                          </h4>
                          {col.links.length > 0 ? (
                            <ul className="space-y-2.5">
                              {col.links.map((link, lidx) => (
                                <li key={lidx}>
                                  <button 
                                    onClick={() => handleSubCategoryClick(link)}
                                    className="text-sm text-foreground/80 hover:text-primary hover:underline transition-colors text-left"
                                  >
                                    {link}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <span className="text-xs text-muted-foreground italic">En cours...</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

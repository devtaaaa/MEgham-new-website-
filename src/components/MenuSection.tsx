import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Utensils, Coffee, Search, ArrowRight, Info } from 'lucide-react';
import { siteData, MenuItem } from '../content/siteData';
import { MenuItemCard } from './MenuItemCard';

interface MenuSectionProps {
  onOpenReservation?: () => void;
}

export const MenuSection: React.FC<MenuSectionProps> = () => {
  const [activeMenuType, setActiveMenuType] = useState<'main' | 'coffee-bar'>('main');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const mainCategories = [
    { id: 'all', label: 'All Sections' },
    { id: 'soups-starters', label: 'Small Plates & Appetizers' },
    { id: 'tandoor', label: 'Tandoor Delicacies' },
    { id: 'chinese', label: 'Chinese, Rice, Noodles & Dimsums' },
    { id: 'continental', label: 'Pasta, Sandwiches & Bowls' },
    { id: 'pizza', label: 'Pizza' },
    { id: 'south-indian', label: 'Taste of South India' },
    { id: 'indian-mains', label: 'Dal, Vegetables & Gravies' },
    { id: 'breads-rice-sides', label: 'Roti, Biryani, Raita & Salad' },
    { id: 'kids-desserts', label: 'Kid’s Choice & Sweet Delicacies' },
  ];

  const coffeeCategories = [
    { id: 'all', label: 'All Drinks' },
    { id: 'espresso-brews', label: 'Classic Brews & Manual Coffee' },
    { id: 'cold-brews-coffees', label: 'Cold Brew’s & Cold Coffee’s' },
    { id: 'speciality-matcha', label: 'Megham Speciality & Matcha' },
    { id: 'teas', label: 'Hot & Iced Tea' },
    { id: 'mocktails', label: 'Mocktails' },
    { id: 'shakes-smoothies', label: 'Shakes & Smoothie’s' },
  ];

  const currentCategories = activeMenuType === 'main' ? mainCategories : coffeeCategories;
  const rawItems: MenuItem[] = activeMenuType === 'main' ? siteData.menu : siteData.coffeeBar;

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rawItems.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch =
        q === '' ||
        item.name.toLowerCase().includes(q) ||
        item.sectionHeading.toLowerCase().includes(q) ||
        (item.description ? item.description.toLowerCase().includes(q) : false);
      return matchesCategory && matchesSearch;
    });
  }, [rawItems, activeCategory, searchQuery]);

  // Show a manageable preview on Home Page while keeping exact section headings intact
  const visiblePreviewItems = useMemo(() => {
    if (searchQuery.trim() !== '' || activeCategory !== 'all') {
      return filteredItems;
    }
    return filteredItems.slice(0, 18);
  }, [filteredItems, searchQuery, activeCategory]);

  const groupedSections = useMemo(() => {
    const map = new Map<string, { heading: string; items: MenuItem[] }>();
    visiblePreviewItems.forEach((item) => {
      const existing = map.get(item.sectionHeading);
      if (existing) {
        existing.items.push(item);
      } else {
        map.set(item.sectionHeading, { heading: item.sectionHeading, items: [item] });
      }
    });
    return Array.from(map.values());
  }, [visiblePreviewItems]);

  return (
    <section id="menu" className="py-24 bg-creamy-white text-espresso relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-warm-beige/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-soft-caramel/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-caramel px-4 py-1.5 rounded-full bg-beige/50 border border-gold/30 inline-block">
            Main Menu &amp; Coffee Bar (April 2026)
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-espresso">
            Our Rooftop Menu &amp; Drinks
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto" />
          <p className="text-sm sm:text-base text-chocolate/80 leading-relaxed font-light">
            {siteData.menuNotes.currencyNote} {siteData.menuNotes.mainMenuNote} Add items directly to build your WhatsApp order quotation.
          </p>
        </div>

        {/* Switcher */}
        <div className="flex items-center justify-center mb-8">
          <div className="inline-flex p-1.5 rounded-full bg-beige/60 border border-gold/40 shadow-inner">
            <button
              type="button"
              onClick={() => {
                setActiveMenuType('main');
                setActiveCategory('all');
              }}
              className={`flex items-center gap-2 px-6 sm:px-8 py-3 rounded-full text-xs sm:text-sm font-serif font-bold uppercase tracking-wider transition-all duration-300 ${
                activeMenuType === 'main'
                  ? 'bg-deep-espresso text-cream shadow-luxury'
                  : 'text-chocolate hover:text-espresso'
              }`}
            >
              <Utensils className="w-4 h-4 text-gold" />
              <span>Main Menu</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveMenuType('coffee-bar');
                setActiveCategory('all');
              }}
              className={`flex items-center gap-2 px-6 sm:px-8 py-3 rounded-full text-xs sm:text-sm font-serif font-bold uppercase tracking-wider transition-all duration-300 ${
                activeMenuType === 'coffee-bar'
                  ? 'bg-deep-espresso text-cream shadow-luxury'
                  : 'text-chocolate hover:text-espresso'
              }`}
            >
              <Coffee className="w-4 h-4 text-gold" />
              <span>Coffee Bar Drinks</span>
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="max-w-md mx-auto mb-8">
          <label htmlFor="home-menu-search" className="sr-only">
            Search menu
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-caramel absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="home-menu-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${activeMenuType === 'main' ? 'soups, tandoor, pasta, pizza, dosa...' : 'brews, matcha, teas, mocktails, shakes...'}`}
              className="w-full pl-11 pr-10 py-2.5 rounded-full bg-cream border border-gold/40 text-xs sm:text-sm text-espresso placeholder-chocolate/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold shadow-xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-chocolate/60 hover:text-espresso font-bold"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {currentCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-espresso text-cream shadow-luxury'
                  : 'bg-beige/40 text-chocolate hover:bg-beige/70 border border-gold/25'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Sectioned Items */}
        {groupedSections.length === 0 ? (
          <div className="text-center py-12 bg-cream border border-gold/25 rounded-editorial">
            <p className="font-serif text-lg font-semibold text-espresso">No matching items</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-3 px-5 py-2 rounded-full bg-espresso text-cream text-xs uppercase tracking-wider font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {groupedSections.map((section) => (
              <div key={section.heading} className="space-y-4">
                <div className="flex items-center justify-between border-b border-gold/35 pb-2">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-espresso">
                    {section.heading}
                  </h3>
                  <span className="text-xs text-chocolate/70 font-medium">
                    {section.items.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {section.items.map((item) => (
                    <MenuItemCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Link to Full Dedicated Menu Page */}
        <div className="mt-12 text-center space-y-3">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-deep-espresso hover:bg-chocolate text-cream font-serif font-bold text-xs sm:text-sm tracking-wider uppercase shadow-luxury hover:shadow-gold-glow transition-all"
          >
            <span>Open Complete Dedicated Menu ({siteData.menu.length + siteData.coffeeBar.length} Items)</span>
            <ArrowRight className="w-4 h-4 text-gold" />
          </Link>
          <p className="text-[11px] text-chocolate/75 flex items-center justify-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-caramel" />
            <span>{siteData.menuNotes.prePublishNotice}</span>
          </p>
        </div>
      </div>
    </section>
  );
};

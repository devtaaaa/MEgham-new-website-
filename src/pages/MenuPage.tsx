import React, { useState, useMemo } from 'react';
import { PageHeader } from '../components/PageHeader';
import { MenuItemCard } from '../components/MenuItemCard';
import { PhotoFramePlaceholder } from '../components/PhotoFramePlaceholder';
import { BrandLogo } from '../components/BrandLogo';
import { Utensils, Coffee, Search, Info, SlidersHorizontal } from 'lucide-react';
import { siteData, MenuItem } from '../content/siteData';
import {
  ADDON_FLAVOUR_MODIFIERS,
  ALTERNATIVE_MILK_MODIFIERS,
} from '../content/coffeeBarData';

interface MenuPageProps {
  onOpenReservation?: () => void;
}

type MenuScope = 'main' | 'coffee-bar' | 'all';

export const MenuPage: React.FC<MenuPageProps> = () => {
  const [activeScope, setActiveScope] = useState<MenuScope>('main');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const mainCategories = [
    { id: 'all', label: 'All Sections (27)' },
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
    { id: 'all', label: 'All Drinks (11)' },
    { id: 'espresso-brews', label: 'Classic Brews & Manual Coffee' },
    { id: 'cold-brews-coffees', label: 'Cold Brew’s & Cold Coffee’s' },
    { id: 'speciality-matcha', label: 'Speciality & Matcha' },
    { id: 'teas', label: 'Hot & Iced Tea' },
    { id: 'mocktails', label: 'Mocktails' },
    { id: 'shakes-smoothies', label: 'Shakes & Smoothie’s' },
  ];

  const allCombinedCategories = [
    { id: 'all', label: 'All Menus & Sections (38)' },
    ...mainCategories.slice(1),
    ...coffeeCategories.slice(1),
  ];

  const categoryPills =
    activeScope === 'main'
      ? mainCategories
      : activeScope === 'coffee-bar'
      ? coffeeCategories
      : allCombinedCategories;

  const baseItems: MenuItem[] = useMemo(() => {
    if (activeScope === 'main') return siteData.menu;
    if (activeScope === 'coffee-bar') return siteData.coffeeBar;
    return [...siteData.menu, ...siteData.coffeeBar];
  }, [activeScope]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return baseItems.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      const matchesQuery =
        q === '' ||
        item.name.toLowerCase().includes(q) ||
        item.sectionHeading.toLowerCase().includes(q) ||
        (item.description ? item.description.toLowerCase().includes(q) : false);
      return matchesCat && matchesQuery;
    });
  }, [baseItems, activeCategory, searchQuery]);

  // Preserve exact source section order and group items under exact section headings
  const groupedSections = useMemo(() => {
    const map = new Map<string, { heading: string; menuType: 'main' | 'coffee-bar'; items: MenuItem[] }>();
    filteredItems.forEach((item) => {
      const key = `${item.menuType}::${item.sectionHeading}`;
      const existing = map.get(key);
      if (existing) {
        existing.items.push(item);
      } else {
        map.set(key, {
          heading: item.sectionHeading,
          menuType: item.menuType,
          items: [item],
        });
      }
    });
    return Array.from(map.values());
  }, [filteredItems]);

  const handleScopeChange = (scope: MenuScope) => {
    setActiveScope(scope);
    setActiveCategory('all');
  };

  return (
    <div className="bg-cream text-espresso min-h-screen pb-24">
      <PageHeader
        badge="Official Menu Catalog"
        title={
          <>
            <BrandLogo variant="light" inline /> Restaurant &amp; Coffee Bar Menu
          </>
        }
        subtitle="Browse our complete Main Menu and April 2026 Coffee Bar drinks list. Select items, choose available drink options, and review your WhatsApp order quotation."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Our Menu' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        {/* Source Pricing & Transparency Notes */}
        <div className="bg-beige/35 border border-gold/35 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-chocolate/90">
          <div className="flex items-start gap-2.5">
            <Info className="w-4 h-4 text-caramel shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-espresso">
                {siteData.menuNotes.currencyNote} {siteData.menuNotes.mainMenuNote}
              </p>
              <p className="text-[11px] text-chocolate/75 mt-0.5">
                {siteData.menuNotes.prePublishNotice}
              </p>
            </div>
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-caramel whitespace-nowrap bg-creamy-white px-3 py-1 rounded-full border border-gold/25">
            {siteData.menu.length} Dishes • {siteData.coffeeBar.length} Drinks
          </span>
        </div>

        {/* Visual Showcase Placeholders (Strictly no invented food photos) */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-[11px] uppercase tracking-widest text-caramel font-semibold">
                Official Menu Media
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-espresso">
                Dish &amp; Beverage Showcase Slots
              </h2>
            </div>
            <p className="text-xs text-chocolate/70">
              Photo placeholders reserved for official dish photography supplied by <BrandLogo variant="dark" inline />.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <PhotoFramePlaceholder
              title="Small Plates & Tandoor"
              category="Main Menu"
              caption="Placeholder reserved for official Tandoor & Starters photography."
              aspectRatio="square"
              instagramUrl={siteData.brand.instagramUrl}
              date="Photo Placeholder"
            />
            <PhotoFramePlaceholder
              title="Indian Mains & Curries"
              category="Main Menu"
              caption="Placeholder reserved for official Dal, Signature Gravies & Biryani photography."
              aspectRatio="square"
              instagramUrl={siteData.brand.instagramUrl}
              date="Photo Placeholder"
            />
            <PhotoFramePlaceholder
              title="Pasta, Pizza & South Indian"
              category="Main Menu"
              caption="Placeholder reserved for official Continental, Pizza & Dosa photography."
              aspectRatio="square"
              instagramUrl={siteData.brand.instagramUrl}
              date="Photo Placeholder"
            />
            <PhotoFramePlaceholder
              title="Megham Coffee Bar"
              category="Drinks Menu (April 2026)"
              caption="Placeholder reserved for official Brews, Matcha & Mocktails photography."
              aspectRatio="square"
              instagramUrl={siteData.brand.instagramUrl}
              date="Photo Placeholder"
            />
          </div>
        </div>

        {/* Sticky / Sticky-Feel Navigation & Filter Controls */}
        <div className="space-y-6 pt-4 border-t border-beige">
          {/* Top Scope Selector: Main Menu | Coffee Bar | Both */}
          <div className="flex justify-center">
            <div
              className="inline-flex flex-wrap justify-center p-1.5 rounded-full bg-beige/60 border border-gold/40 shadow-inner gap-1"
              role="tablist"
              aria-label="Select Menu"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeScope === 'main'}
                onClick={() => handleScopeChange('main')}
                className={`flex items-center gap-2 px-5 sm:px-7 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-serif font-bold uppercase tracking-wider transition-all ${
                  activeScope === 'main'
                    ? 'bg-deep-espresso text-cream shadow-luxury'
                    : 'text-chocolate hover:text-espresso'
                }`}
              >
                <Utensils className="w-4 h-4 text-gold" />
                <span>Main Menu</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeScope === 'coffee-bar'}
                onClick={() => handleScopeChange('coffee-bar')}
                className={`flex items-center gap-2 px-5 sm:px-7 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-serif font-bold uppercase tracking-wider transition-all ${
                  activeScope === 'coffee-bar'
                    ? 'bg-deep-espresso text-cream shadow-luxury'
                    : 'text-chocolate hover:text-espresso'
                }`}
              >
                <Coffee className="w-4 h-4 text-gold" />
                <span>Coffee Bar Drinks</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeScope === 'all'}
                onClick={() => handleScopeChange('all')}
                className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-serif font-bold uppercase tracking-wider transition-all ${
                  activeScope === 'all'
                    ? 'bg-deep-espresso text-cream shadow-luxury'
                    : 'text-chocolate hover:text-espresso'
                }`}
              >
                All Menus
              </button>
            </div>
          </div>

          {/* Coffee Bar April 2026 Subtitle & Modifier Reference Banner */}
          {(activeScope === 'coffee-bar' || activeScope === 'all') && (
            <div className="bg-deep-espresso text-cream rounded-2xl p-4 sm:p-5 border border-gold/40 shadow-sm space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-gold inline-flex items-center gap-1.5 flex-wrap">
                  <BrandLogo variant="light" inline />
                  <span>COFFEE BAR — DRINKS MENU (APRIL 2026)</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-warm-beige/85">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-gold" />
                  Optional drink modifiers available directly inside applicable drink cards
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 text-xs text-warm-beige/90 pt-1 border-t border-white/10">
                <p>
                  <strong className="text-gold">ADD-ON FLAVOURS — ₹45 EACH:</strong>{' '}
                  {ADDON_FLAVOUR_MODIFIERS.map((f) => f.name).join(', ')}
                </p>
                <p>
                  <strong className="text-gold">ALTERNATIVE MILK OPTIONS — ₹55 EACH:</strong>{' '}
                  {ALTERNATIVE_MILK_MODIFIERS.map((m) => m.name).join(', ')}
                </p>
              </div>
            </div>
          )}

          {/* Search Field */}
          <div className="max-w-xl mx-auto">
            <label htmlFor="menu-page-search" className="sr-only">
              Search menu items
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-caramel absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="menu-page-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes, soups, pizza, dosa, matcha, coffee, mocktails..."
                className="w-full pl-11 pr-10 py-3 rounded-full bg-creamy-white border border-gold/40 text-sm text-espresso placeholder-chocolate/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold shadow-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-chocolate/70 hover:text-espresso font-bold"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div
            className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none"
            role="navigation"
            aria-label="Menu categories"
          >
            {categoryPills.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-[11px] sm:text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all ${
                  activeCategory === cat.id
                    ? 'bg-espresso text-cream shadow-luxury'
                    : 'bg-beige/45 text-chocolate hover:bg-beige/75 border border-gold/25'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Quick Jump Strip of Exact Section Headings */}
          {groupedSections.length > 1 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none text-[11px]">
              <span className="text-chocolate/70 font-semibold uppercase tracking-wider shrink-0 mr-1">
                Sections:
              </span>
              {groupedSections.map((sec) => {
                const anchorId = `sec-${sec.menuType}-${sec.heading.replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase()}`;
                return (
                  <a
                    key={anchorId}
                    href={`#${anchorId}`}
                    className="px-2.5 py-1 rounded-md bg-creamy-white border border-gold/25 text-chocolate hover:text-espresso hover:border-gold whitespace-nowrap transition-colors"
                  >
                    {sec.heading}
                  </a>
                );
              })}
            </div>
          )}

          {/* Results Summary */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-beige pb-3 text-xs text-chocolate/75 font-serif">
            <span>
              Showing {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'} across{' '}
              {groupedSections.length} {groupedSections.length === 1 ? 'section' : 'sections'}
            </span>
            <span>{siteData.menuNotes.currencyNote}</span>
          </div>

          {/* Sectioned Menu Render */}
          {groupedSections.length === 0 ? (
            <div className="text-center py-16 bg-creamy-white border border-gold/25 rounded-editorial space-y-3">
              <p className="font-serif text-xl font-bold text-espresso">
                No matching items found
              </p>
              <p className="text-xs text-chocolate/75">
                Try clearing your search or switching between Main Menu and Coffee Bar.
              </p>
              <div className="flex justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                    setActiveScope('all');
                  }}
                  className="px-5 py-2 rounded-full bg-espresso text-cream text-xs uppercase tracking-wider font-semibold"
                >
                  Show All Items
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-12">
              {groupedSections.map((section) => {
                const anchorId = `sec-${section.menuType}-${section.heading.replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase()}`;
                return (
                  <section
                    key={anchorId}
                    id={anchorId}
                    className="scroll-mt-28 space-y-5"
                  >
                    <div className="flex items-center justify-between border-b-2 border-gold/40 pb-2.5">
                      <div>
                        <span className="text-[10px] uppercase tracking-widest font-semibold text-caramel inline-flex items-center gap-1">
                          {section.menuType === 'main' ? (
                            'Main Menu'
                          ) : (
                            <>
                              <BrandLogo variant="dark" inline />
                              <span>Coffee Bar (April 2026)</span>
                            </>
                          )}
                        </span>
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-espresso tracking-wide">
                          {section.heading}
                        </h3>
                      </div>
                      <span className="text-xs font-semibold text-chocolate/70 bg-beige/40 px-3 py-1 rounded-full">
                        {section.items.length}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {section.items.map((item) => (
                        <MenuItemCard
                          key={item.id}
                          item={item}
                          showPhotoPlaceholder={true}
                        />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

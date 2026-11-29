import React, { useState, useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Check, SlidersHorizontal, ImageIcon } from 'lucide-react';
import { MenuItem, ModifierOption } from '../content/siteData';
import {
  ADDON_FLAVOUR_MODIFIERS,
  ALTERNATIVE_MILK_MODIFIERS,
} from '../content/coffeeBarData';
import { useCart } from '../context/CartContext';

interface MenuItemCardProps {
  item: MenuItem;
  showPhotoPlaceholder?: boolean;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({
  item,
  showPhotoPlaceholder = false,
}) => {
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState<number>(1);
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>(undefined);
  const [selectedFlavours, setSelectedFlavours] = useState<ModifierOption[]>([]);
  const [selectedAltMilk, setSelectedAltMilk] = useState<ModifierOption | undefined>(undefined);
  const [showCustomise, setShowCustomise] = useState<boolean>(false);
  const [variantWarning, setVariantWarning] = useState<boolean>(false);
  const [justAdded, setJustAdded] = useState<boolean>(false);

  const hasVariants = Boolean(item.variants && item.variants.length > 0);
  const hasModifiers = Boolean(item.allowAddOnFlavours || item.allowAlternativeMilk);

  useEffect(() => {
    if (!justAdded) return;
    const timer = window.setTimeout(() => setJustAdded(false), 1500);
    return () => window.clearTimeout(timer);
  }, [justAdded]);

  const toggleFlavour = (mod: ModifierOption) => {
    setSelectedFlavours((prev) =>
      prev.some((m) => m.id === mod.id)
        ? prev.filter((m) => m.id !== mod.id)
        : [...prev, mod]
    );
  };

  const toggleAltMilk = (mod: ModifierOption) => {
    setSelectedAltMilk((prev) => (prev?.id === mod.id ? undefined : mod));
  };

  const modifiersPrice =
    selectedFlavours.reduce((sum, f) => sum + f.price, 0) +
    (selectedAltMilk ? selectedAltMilk.price : 0);

  const currentUnitPrice = item.price + modifiersPrice;

  const handleAdd = () => {
    if (hasVariants && !selectedVariant) {
      setVariantWarning(true);
      return;
    }

    addToCart({
      item,
      selectedVariant: selectedVariant ?? item.sourceVariantNote,
      selectedFlavours,
      selectedAlternativeMilk: selectedAltMilk,
      quantity,
    });

    // Quietly confirm inline without opening cart or navigating away
    setQuantity(1);
    setJustAdded(true);
    setVariantWarning(false);
  };

  return (
    <article className="bg-creamy-white border border-gold/25 hover:border-gold/60 rounded-editorial p-4 sm:p-5 shadow-sm hover:shadow-luxury transition-all duration-300 flex flex-col justify-between gap-4">
      <div className="space-y-3">
        {/* Top Row: Optional Photo Placeholder + Name, Variant Note & Price */}
        <div className="flex items-start gap-3.5">
          {showPhotoPlaceholder && (
            <div
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-beige/35 border border-gold/25 flex flex-col items-center justify-center shrink-0 text-caramel/70 select-none"
              aria-label="Photo placeholder"
            >
              <ImageIcon className="w-5 h-5 mb-1 opacity-60" />
              <span className="text-[9px] uppercase tracking-wider font-medium opacity-75">
                Photo
              </span>
            </div>
          )}

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2.5">
              <div className="space-y-1">
                <h4 className="font-serif text-base sm:text-lg font-bold text-espresso leading-snug">
                  {item.name}
                </h4>

                {/* Explicit variant info when listed in source (e.g. Hot, Iced, Dessert, or Hot/Iced choice) */}
                {item.sourceVariantNote && !hasVariants && (
                  <span className="inline-block text-[10px] uppercase tracking-wider font-semibold text-caramel bg-beige/50 border border-gold/25 px-2 py-0.5 rounded-full">
                    {item.sourceVariantNote}
                  </span>
                )}
              </div>

              {/* Price display in ₹ */}
              <div className="text-right shrink-0">
                <span className="inline-block text-sm sm:text-base font-serif font-bold text-espresso bg-beige/40 px-2.5 py-1 rounded-lg border border-gold/30 whitespace-nowrap">
                  ₹{currentUnitPrice}
                </span>
                {modifiersPrice > 0 && (
                  <span className="block text-[10px] text-caramel mt-0.5">
                    Base ₹{item.price}
                  </span>
                )}
              </div>
            </div>

            {/* Source Description — rendered ONLY if supplied */}
            {item.description && (
              <p className="text-xs sm:text-[13px] text-chocolate/80 font-light leading-relaxed mt-1.5">
                {item.description}
              </p>
            )}
          </div>
        </div>

        {/* Explicit Variant Selector (only when source specifies options such as Hot/Iced or Dry/Gravy) */}
        {hasVariants && item.variants && (
          <div
            className={`pt-2 border-t border-beige/50 ${
              variantWarning ? 'ring-1 ring-amber-600/60 bg-amber-50/60 rounded-lg p-2 -mx-1' : ''
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-chocolate/90">
                Select Option *
              </span>
              {variantWarning && (
                <span className="text-[11px] font-semibold text-amber-800">
                  Please choose an option
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {item.variants.map((variant) => {
                const isSelected = selectedVariant === variant;
                return (
                  <button
                    key={variant}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSelectedVariant(variant);
                      setVariantWarning(false);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                      isSelected
                        ? 'bg-espresso text-cream border-espresso shadow-xs'
                        : 'bg-cream text-chocolate border-gold/35 hover:border-gold hover:bg-beige/40'
                    }`}
                  >
                    {variant}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Optional Drink Modifiers (Add-on Flavours ₹45 each, Alternative Milk ₹55 each) */}
        {hasModifiers && (
          <div className="pt-2 border-t border-beige/50">
            <button
              type="button"
              onClick={() => setShowCustomise((prev) => !prev)}
              aria-expanded={showCustomise}
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-caramel hover:text-espresso transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-gold" />
              <span>
                {showCustomise ? 'Hide Customisations' : 'Add Flavour / Milk Options (Optional)'}
              </span>
              {modifiersPrice > 0 && !showCustomise && (
                <span className="ml-1 px-2 py-0.5 rounded-full bg-gold/20 text-espresso text-[10px]">
                  +₹{modifiersPrice}
                </span>
              )}
            </button>

            {showCustomise && (
              <div className="mt-2.5 space-y-3 bg-beige/25 border border-gold/25 rounded-xl p-3">
                {item.allowAddOnFlavours && (
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider font-bold text-chocolate/80 mb-1.5">
                      Add-on Flavours (+₹45 each)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {ADDON_FLAVOUR_MODIFIERS.map((flv) => {
                        const checked = selectedFlavours.some((f) => f.id === flv.id);
                        return (
                          <button
                            key={flv.id}
                            type="button"
                            aria-pressed={checked}
                            onClick={() => toggleFlavour(flv)}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-all ${
                              checked
                                ? 'bg-espresso text-cream border-espresso'
                                : 'bg-creamy-white text-chocolate border-gold/30 hover:border-gold'
                            }`}
                          >
                            {checked ? '✓ ' : '+ '}
                            {flv.name} (₹{flv.price})
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {item.allowAlternativeMilk && (
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider font-bold text-chocolate/80 mb-1.5">
                      Alternative Milk Options (+₹55)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {ALTERNATIVE_MILK_MODIFIERS.map((milk) => {
                        const checked = selectedAltMilk?.id === milk.id;
                        return (
                          <button
                            key={milk.id}
                            type="button"
                            aria-pressed={checked}
                            onClick={() => toggleAltMilk(milk)}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-all ${
                              checked
                                ? 'bg-espresso text-cream border-espresso'
                                : 'bg-creamy-white text-chocolate border-gold/30 hover:border-gold'
                            }`}
                          >
                            {checked ? '✓ ' : '+ '}
                            {milk.name} (₹{milk.price})
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Row: Quantity Controls & Add to Cart */}
      <div className="pt-3 border-t border-beige/60 flex items-center justify-between gap-3">
        {/* Minus / Quantity / Plus */}
        <div
          className="inline-flex items-center rounded-full border border-gold/35 bg-cream p-0.5"
          role="group"
          aria-label={`Quantity for ${item.name}`}
        >
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={quantity <= 1}
            aria-label={`Decrease quantity for ${item.name}`}
            className="w-8 h-8 rounded-full flex items-center justify-center text-espresso hover:bg-beige/60 disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="w-8 text-center text-xs sm:text-sm font-bold text-espresso select-none">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            aria-label={`Increase quantity for ${item.name}`}
            className="w-8 h-8 rounded-full flex items-center justify-center text-espresso hover:bg-beige/60 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Add to Cart Button (quiet state feedback) */}
        <button
          type="button"
          onClick={handleAdd}
          className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-xs ${
            justAdded
              ? 'bg-emerald-800 text-cream'
              : 'bg-espresso hover:bg-chocolate text-cream hover:shadow-luxury'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-3.5 h-3.5 text-gold" />
              <span>Added to Order</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-3.5 h-3.5 text-gold" />
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
};

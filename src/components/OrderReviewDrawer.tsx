import React, { useState, useEffect } from 'react';
import { X, Minus, Plus, Trash2, MessageCircle, ShoppingBag, AlertCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { siteData } from '../content/siteData';
import { BrandLogo } from './BrandLogo';

export const OrderReviewDrawer: React.FC = () => {
  const {
    items,
    totalItemsCount,
    grandTotal,
    isOrderReviewOpen,
    closeOrderReview,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [customerContact, setCustomerContact] = useState('');
  const [whatsappDispatched, setWhatsappDispatched] = useState(false);

  useEffect(() => {
    if (!isOrderReviewOpen) {
      setWhatsappDispatched(false);
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeOrderReview();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOrderReviewOpen, closeOrderReview]);

  if (!isOrderReviewOpen) return null;

  const formatWhatsAppQuotation = (): string => {
    const lines: string[] = [
      `*${siteData.brand.name} — ${siteData.brand.tagline}*`,
      `*ORDER QUOTATION REQUEST*`,
      '',
    ];

    if (customerName.trim() || customerContact.trim()) {
      lines.push('*Customer Details:*');
      if (customerName.trim()) lines.push(`Name: ${customerName.trim()}`);
      if (customerContact.trim()) lines.push(`Contact: ${customerContact.trim()}`);
      lines.push('');
    }

    lines.push('*Order Items:*');
    items.forEach((entry, index) => {
      const variantText = entry.selectedVariant ? ` (${entry.selectedVariant})` : '';
      const lineTotal = entry.unitPrice * entry.quantity;
      lines.push(`${index + 1}. ${entry.item.name}${variantText}`);

      if (entry.selectedFlavours.length > 0) {
        const flvText = entry.selectedFlavours
          .map((f) => `${f.name} (+₹${f.price})`)
          .join(', ');
        lines.push(`   • Add-on Flavours: ${flvText}`);
      }
      if (entry.selectedAlternativeMilk) {
        lines.push(
          `   • Alternative Milk: ${entry.selectedAlternativeMilk.name} (+₹${entry.selectedAlternativeMilk.price})`
        );
      }

      lines.push(
        `   Qty: ${entry.quantity} × ₹${entry.unitPrice} = ₹${lineTotal}`
      );
    });

    lines.push('');
    lines.push(`*Estimated Grand Total: ₹${grandTotal}*`);
    lines.push('_(Taxes extra as applicable. Water bottle on MRP.)_');
    lines.push('');
    lines.push('Please confirm current availability and final order confirmation. Thank you!');

    return lines.join('\n');
  };

  const handlePlaceFinalOrder = () => {
    if (items.length === 0) return;

    const message = formatWhatsAppQuotation();
    const targetNumber = siteData.brand.orderWhatsappNumber || siteData.brand.whatsappNumber;
    const whatsappUrl = `https://wa.me/${targetNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setWhatsappDispatched(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-deep-espresso/75 backdrop-blur-sm animate-fade-in"
      onClick={closeOrderReview}
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-review-title"
    >
      <div
        className="relative w-full max-w-lg bg-cream text-espresso h-full flex flex-col shadow-2xl border-l border-gold/40"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 bg-deep-espresso text-cream border-b border-gold/30 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center text-gold">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 id="order-review-title" className="font-serif text-lg sm:text-xl font-bold">
                Review Your Order
              </h2>
              <p className="text-[11px] text-warm-beige/80 flex items-center gap-1">
                <span>
                  {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'} selected •
                </span>
                <BrandLogo variant="light" inline />
                <span>Menu Quotation</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeOrderReview}
            className="p-2 rounded-full text-warm-beige hover:text-gold hover:bg-white/10 transition-colors"
            aria-label="Close Order Review"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
          {items.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <ShoppingBag className="w-10 h-10 text-caramel/50 mx-auto" />
              <p className="font-serif text-lg font-semibold text-espresso">
                Your order quotation list is empty
              </p>
              <p className="text-xs text-chocolate/75 max-w-xs mx-auto">
                Browse our Main Menu and Coffee Bar to select items, customise drink options, and prepare your WhatsApp order quotation.
              </p>
              <button
                type="button"
                onClick={closeOrderReview}
                className="px-5 py-2 rounded-full bg-espresso text-cream text-xs uppercase tracking-wider font-semibold"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs text-chocolate/75 pb-2 border-b border-beige">
                <span className="font-semibold uppercase tracking-wider">Selected Items</span>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-red-700 hover:underline font-medium"
                >
                  Clear All
                </button>
              </div>

              <ul className="space-y-3.5">
                {items.map((entry) => {
                  const lineTotal = entry.unitPrice * entry.quantity;
                  return (
                    <li
                      key={entry.cartKey}
                      className="bg-creamy-white border border-gold/25 rounded-2xl p-4 shadow-xs space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <span className="text-[10px] uppercase tracking-wider text-caramel font-semibold block">
                            {entry.item.sectionHeading}
                          </span>
                          <h3 className="font-serif text-base font-bold text-espresso leading-snug">
                            {entry.item.name}
                            {entry.selectedVariant && (
                              <span className="ml-1.5 text-xs font-sans font-semibold text-caramel bg-beige/50 px-2 py-0.5 rounded-full">
                                {entry.selectedVariant}
                              </span>
                            )}
                          </h3>

                          {/* Modifiers summary */}
                          {(entry.selectedFlavours.length > 0 || entry.selectedAlternativeMilk) && (
                            <div className="mt-1 space-y-0.5 text-[11px] text-chocolate/80">
                              {entry.selectedFlavours.length > 0 && (
                                <p>
                                  + Flavours:{' '}
                                  {entry.selectedFlavours
                                    .map((f) => `${f.name} (₹${f.price})`)
                                    .join(', ')}
                                </p>
                              )}
                              {entry.selectedAlternativeMilk && (
                                <p>
                                  + Milk: {entry.selectedAlternativeMilk.name} (₹
                                  {entry.selectedAlternativeMilk.price})
                                </p>
                              )}
                            </div>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(entry.cartKey)}
                          aria-label={`Remove ${entry.item.name}`}
                          className="p-1.5 rounded-full text-chocolate/60 hover:text-red-700 hover:bg-red-50 transition-colors shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-beige/60">
                        <div className="flex items-center gap-3">
                          <div className="inline-flex items-center rounded-full border border-gold/35 bg-cream p-0.5">
                            <button
                              type="button"
                              onClick={() => updateQuantity(entry.cartKey, entry.quantity - 1)}
                              aria-label={`Decrease quantity for ${entry.item.name}`}
                              className="w-7 h-7 rounded-full flex items-center justify-center text-espresso hover:bg-beige/60"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-bold text-espresso">
                              {entry.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(entry.cartKey, entry.quantity + 1)}
                              aria-label={`Increase quantity for ${entry.item.name}`}
                              className="w-7 h-7 rounded-full flex items-center justify-center text-espresso hover:bg-beige/60"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-xs text-chocolate/75">
                            @ ₹{entry.unitPrice} each
                          </span>
                        </div>

                        <span className="font-serif font-bold text-base text-espresso">
                          ₹{lineTotal}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Optional Customer Info */}
              <div className="bg-beige/25 border border-gold/30 rounded-2xl p-4 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-espresso">
                  Your Details (Optional)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="order-customer-name"
                      className="block text-[11px] font-medium text-chocolate/80 mb-1"
                    >
                      Your Name
                    </label>
                    <input
                      id="order-customer-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Optional"
                      className="w-full px-3.5 py-2 rounded-xl border border-gold/35 bg-creamy-white text-xs text-espresso focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="order-customer-contact"
                      className="block text-[11px] font-medium text-chocolate/80 mb-1"
                    >
                      Contact Number
                    </label>
                    <input
                      id="order-customer-contact"
                      type="tel"
                      value={customerContact}
                      onChange={(e) => setCustomerContact(e.target.value)}
                      placeholder="Optional"
                      className="w-full px-3.5 py-2 rounded-xl border border-gold/35 bg-creamy-white text-xs text-espresso focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Sticky Footer Summary */}
        {items.length > 0 && (
          <div className="px-5 sm:px-6 py-4 bg-creamy-white border-t border-gold/35 space-y-3 shrink-0 shadow-[0_-10px_25px_rgba(43,27,22,0.08)]">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-base sm:text-lg font-serif font-bold text-espresso">
                <span>Grand Total</span>
                <span>₹{grandTotal}</span>
              </div>
              <p className="text-[11px] text-chocolate/75">
                {siteData.menuNotes.currencyNote} {siteData.menuNotes.mainMenuNote}
              </p>
            </div>

            {whatsappDispatched ? (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" />
                <div>
                  <p className="font-semibold">WhatsApp opened with your order quotation.</p>
                  <p className="mt-0.5 font-light">
                    Please send the pre-filled message in WhatsApp. Your order is not confirmed until <BrandLogo variant="dark" inline /> replies to confirm prices and availability.
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-[11px] text-chocolate/80 flex items-start gap-1.5 leading-snug">
                <AlertCircle className="w-3.5 h-3.5 text-caramel shrink-0 mt-0.5" />
                <span>
                  Clicking below prepares your WhatsApp quotation. Sending it does not automatically confirm the order — <BrandLogo variant="dark" inline /> will confirm pricing and availability.
                </span>
              </p>
            )}

            <button
              type="button"
              onClick={handlePlaceFinalOrder}
              className="w-full py-3.5 px-6 rounded-full bg-deep-espresso hover:bg-chocolate text-cream font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-luxury hover:shadow-gold-glow transition-all"
            >
              <MessageCircle className="w-4 h-4 text-gold" />
              <span>Place Your Final Order</span>
            </button>

            <p className="text-[10px] text-center text-chocolate/65">
              WhatsApp Target: {siteData.brand.phoneFormatted} (Confirm official number in siteData before publishing)
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

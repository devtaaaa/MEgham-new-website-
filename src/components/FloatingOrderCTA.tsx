import React from 'react';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const FloatingOrderCTA: React.FC = () => {
  const { totalItemsCount, grandTotal, openOrderReview, isOrderReviewOpen } = useCart();

  // Hidden when cart is empty or while drawer is open
  if (totalItemsCount === 0 || isOrderReviewOpen) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-6 z-40 flex justify-end pointer-events-none">
      <button
        type="button"
        onClick={openOrderReview}
        className="pointer-events-auto w-full sm:w-auto flex items-center justify-between sm:justify-center gap-4 px-5 py-3.5 rounded-full bg-deep-espresso hover:bg-chocolate text-cream border border-gold/60 shadow-[0_14px_40px_rgba(0,0,0,0.45)] hover:shadow-gold-glow transition-all duration-300 group"
        aria-label={`Review Order and Place Order (${totalItemsCount} items, Grand Total ₹${grandTotal})`}
      >
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9 rounded-full bg-gold/20 border border-gold/50 flex items-center justify-center text-gold shrink-0">
            <ShoppingBag className="w-4 h-4" />
            <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-gold text-deep-espresso text-[10px] font-bold flex items-center justify-center shadow-xs">
              {totalItemsCount}
            </span>
          </div>
          <div className="text-left">
            <span className="block text-xs sm:text-sm font-bold tracking-wide text-cream">
              Review Order &amp; Place Order
            </span>
            <span className="block text-[11px] text-warm-beige/85 font-light">
              {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'} • Est. Total ₹{grandTotal}
            </span>
          </div>
        </div>

        <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform shrink-0" />
      </button>
    </div>
  );
};

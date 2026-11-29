import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import { MenuItem, ModifierOption } from '../content/siteData';

export interface CartLineItem {
  cartKey: string;
  item: MenuItem;
  selectedVariant?: string;
  selectedFlavours: ModifierOption[];
  selectedAlternativeMilk?: ModifierOption;
  unitPrice: number;
  quantity: number;
}

interface AddToCartParams {
  item: MenuItem;
  selectedVariant?: string;
  selectedFlavours?: ModifierOption[];
  selectedAlternativeMilk?: ModifierOption;
  quantity: number;
}

interface CartContextValue {
  items: CartLineItem[];
  totalItemsCount: number;
  grandTotal: number;
  isOrderReviewOpen: boolean;
  openOrderReview: () => void;
  closeOrderReview: () => void;
  addToCart: (params: AddToCartParams) => void;
  updateQuantity: (cartKey: string, quantity: number) => void;
  removeItem: (cartKey: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

function buildCartKey(
  itemId: string,
  variant: string | undefined,
  flavours: ModifierOption[],
  altMilk: ModifierOption | undefined
): string {
  const flavourKey = flavours
    .map((f) => f.id)
    .sort()
    .join(',');
  return `${itemId}__${variant || 'default'}__${flavourKey || 'none'}__${altMilk?.id || 'regular'}`;
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartLineItem[]>([]);
  const [isOrderReviewOpen, setIsOrderReviewOpen] = useState(false);

  const addToCart = useCallback(
    ({
      item,
      selectedVariant,
      selectedFlavours = [],
      selectedAlternativeMilk,
      quantity,
    }: AddToCartParams) => {
      if (quantity <= 0) return;

      const flavoursTotal = selectedFlavours.reduce((sum, f) => sum + f.price, 0);
      const milkPrice = selectedAlternativeMilk ? selectedAlternativeMilk.price : 0;
      const unitPrice = item.price + flavoursTotal + milkPrice;
      const cartKey = buildCartKey(
        item.id,
        selectedVariant,
        selectedFlavours,
        selectedAlternativeMilk
      );

      // Quietly update cart state — never auto-open drawer or navigate away
      setItems((prev) => {
        const existingIdx = prev.findIndex((entry) => entry.cartKey === cartKey);
        if (existingIdx > -1) {
          const updated = [...prev];
          updated[existingIdx] = {
            ...updated[existingIdx],
            quantity: updated[existingIdx].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            cartKey,
            item,
            selectedVariant,
            selectedFlavours,
            selectedAlternativeMilk,
            unitPrice,
            quantity,
          },
        ];
      });
    },
    []
  );

  const updateQuantity = useCallback((cartKey: string, quantity: number) => {
    setItems((prev) => {
      if (quantity <= 0) {
        return prev.filter((entry) => entry.cartKey !== cartKey);
      }
      return prev.map((entry) =>
        entry.cartKey === cartKey ? { ...entry, quantity } : entry
      );
    });
  }, []);

  const removeItem = useCallback((cartKey: string) => {
    setItems((prev) => prev.filter((entry) => entry.cartKey !== cartKey));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItemsCount = useMemo(
    () => items.reduce((sum, entry) => sum + entry.quantity, 0),
    [items]
  );

  const grandTotal = useMemo(
    () => items.reduce((sum, entry) => sum + entry.unitPrice * entry.quantity, 0),
    [items]
  );

  const openOrderReview = useCallback(() => setIsOrderReviewOpen(true), []);
  const closeOrderReview = useCallback(() => setIsOrderReviewOpen(false), []);

  return (
    <CartContext.Provider
      value={{
        items,
        totalItemsCount,
        grandTotal,
        isOrderReviewOpen,
        openOrderReview,
        closeOrderReview,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextValue => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
};

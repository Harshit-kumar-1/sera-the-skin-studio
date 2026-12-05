"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type CartContextValue = {
  serviceIds: string[];
  addService: (serviceId: string) => void;
  removeService: (serviceId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const cart = useContext(CartContext);

  if (!cart) {
    throw new Error("useCart must be used within CartProvider.");
  }

  return cart;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [serviceIds, setServiceIds] = useState<string[]>([]);

  const addService = useCallback((serviceId: string) => {
    setServiceIds((current) =>
      current.includes(serviceId) ? current : [...current, serviceId],
    );
  }, []);

  const removeService = useCallback((serviceId: string) => {
    setServiceIds((current) => current.filter((id) => id !== serviceId));
  }, []);

  const clearCart = useCallback(() => setServiceIds([]), []);

  const value = useMemo(
    () => ({ serviceIds, addService, removeService, clearCart }),
    [serviceIds, addService, removeService, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

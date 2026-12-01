
"use client";

import { useEffect } from "react";
import { useCartStore } from "@/store/cartStore";

export function useCartHydration() {
  const hasHydrated = useCartStore((state) => state.hasHydrated);

  useEffect(() => {
    useCartStore.persist.rehydrate();
  }, []);

  return hasHydrated;
}

import { create } from "zustand";

import {
  persist,
  createJSONStorage,
} from "zustand/middleware";

import type { Product } from "@/data/products";

// Maximum quantity allowed per product.
export const MAX_CART_QUANTITY = 10;

// Individual shopping cart item.
export type CartItem = {
  productId: string;

  slug: string;

  name: string;

  price: number;

  imageLabel: string;

  image?: string;

  ownershipType?: "platform" | "vendor";

  quantity: number;
};

// Shopping cart state.
type CartState = {
  items: CartItem[];

  hasHydrated: boolean;

  setHasHydrated: (value: boolean) => void;

  addToCart: (
    product: Product,
    quantity?: number
  ) => void;

  updateQuantity: (
    productId: string,
    quantity: number
  ) => void;

  removeFromCart: (
    productId: string
  ) => void;

  clearCart: () => void;
};

// Shopping cart store.
export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      hasHydrated: false,

      // Update hydration status.
      setHasHydrated: (value) =>
        set({
          hasHydrated: value,
        }),

      // Add a product to the cart.
      addToCart: (product, quantity = 1) => {
        // Validate product availability and price.
        if (
          !product.id ||
          !product.available ||
          product.price === null ||
          !Number.isFinite(product.price) ||
          product.price <= 0
        ) {
          return;
        }

        // Reject invalid quantities.
        if (
          !Number.isSafeInteger(quantity) ||
          quantity < 1
        ) {
          return;
        }

        const unitPrice = product.price;

        set((state) => {
          const existingItem = state.items.find(
            (item) =>
              item.productId === product.id
          );

          // Update an existing cart item.
          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.productId === product.id
                  ? {
                      ...item,

                      // Refresh product information.
                      slug: product.slug,

                      name: product.name,

                      price: unitPrice,

                      imageLabel: product.imageLabel,

                      image:
                        product.image ??
                        item.image,

                      ownershipType:
                        product.ownershipType ??
                        item.ownershipType,

                      quantity: Math.min(
                        MAX_CART_QUANTITY,
                        item.quantity + quantity
                      ),
                    }
                  : item
              ),
            };
          }

          // Add a new cart item.
          return {
            items: [
              ...state.items,
              {
                productId: product.id,

                slug: product.slug,

                name: product.name,

                price: unitPrice,

                imageLabel: product.imageLabel,

                image: product.image,

                ownershipType:
                  product.ownershipType,

                quantity: Math.min(
                  MAX_CART_QUANTITY,
                  quantity
                ),
              },
            ],
          };
        });
      },

      // Update product quantity.
      updateQuantity: (productId, quantity) => {
        if (!Number.isSafeInteger(quantity)) {
          return;
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId
              ? {
                  ...item,

                  quantity: Math.min(
                    MAX_CART_QUANTITY,
                    Math.max(1, quantity)
                  ),
                }
              : item
          ),
        }));
      },

      // Remove individual product.
      removeFromCart: (productId) =>
        set((state) => ({
          items: state.items.filter(
            (item) =>
              item.productId !== productId
          ),
        })),

      // Empty the shopping cart.
      clearCart: () =>
        set({
          items: [],
        }),
    }),

    {
      name: "oral-care-cart",

      storage: createJSONStorage(
        () => localStorage
      ),

      skipHydration: true,

      // Only persist shopping cart items.
      partialize: (state) => ({
        items: state.items,
      }),

      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
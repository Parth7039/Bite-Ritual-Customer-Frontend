import api from "@/lib/api";

// Product ownership.

export type ProductOwnershipType =
  | "platform"
  | "vendor";

// Product category.

export type ProductCategory =
  | "toothpaste"
  | "toothbrush"
  | "tongue-care"
  | "bundles";

// Public product information.

export interface Product {
  _id: string;

  name: string;
  slug: string;
  description: string;

  ownershipType: ProductOwnershipType;

  category: ProductCategory;

  images: string[];

  price: number;
  compareAtPrice?: number;

  stock: number;

  isActive: boolean;
  isFeatured: boolean;

  createdAt: string;
  updatedAt: string;
}

// Product listing response.

interface ProductsResponse {
  success: boolean;

  count: number;

  products: Product[];
}

// Individual product response.

interface ProductResponse {
  success: boolean;

  product: Product;
}

// Determine whether a product can currently
// be purchased through the customer checkout.
//
// Vendor purchases will be enabled after
// multi-vendor order management is implemented.

// Controls whether vendor products can be purchased
// through the customer storefront.
export const VENDOR_CHECKOUT_ENABLED =
  process.env.NEXT_PUBLIC_VENDOR_CHECKOUT_ENABLED === "true";

// Determine whether a product is eligible for purchasing.
export const canPurchaseProduct = (
  product: Product
): boolean => {
  const validOwnership =
    product.ownershipType === "platform" ||
    (
      product.ownershipType === "vendor" &&
      VENDOR_CHECKOUT_ENABLED
    );

  return (
    validOwnership &&
    product.isActive === true &&
    Number.isSafeInteger(product.stock) &&
    product.stock > 0 &&
    Number.isFinite(product.price) &&
    product.price > 0
  );
};

// Generate consistent purchasing labels.
export const getProductPurchaseLabel = (
  product: Product
): string => {
  if (!product.isActive) {
    return "Unavailable";
  }

  if (
    product.ownershipType === "vendor" &&
    !VENDOR_CHECKOUT_ENABLED
  ) {
    return "Coming Soon";
  }

  if (
    Number.isSafeInteger(product.stock) &&
    product.stock === 0
  ) {
    return "Out of Stock";
  }

  if (!canPurchaseProduct(product)) {
    return "Unavailable";
  }

  return "Add to Cart";
};

// Retrieve public products.

export const getProducts = async (
  params?: {
    category?: string;
    featured?: boolean;
    search?: string;
  }
): Promise<Product[]> => {
  const response =
    await api.get<ProductsResponse>(
      "/products",
      {
        params,
      }
    );

  return response.data.products;
};

// Retrieve individual public product.

export const getProductBySlug = async (
  slug: string
): Promise<Product> => {
  const response =
    await api.get<ProductResponse>(
      `/products/${encodeURIComponent(slug)}`
    );

  return response.data.product;
};
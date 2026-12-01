
import api from "@/lib/api";

export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  category: "toothpaste" | "toothbrush" | "tongue-care" | "bundles";
  images: string[];
  price: number;
  compareAtPrice?: number;
  stock: number;
  isActive: boolean;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ProductsResponse {
  success: boolean;
  count: number;
  products: Product[];
}

interface ProductResponse {
  success: boolean;
  product: Product;
}

export const getProducts = async (
  params?: {
    category?: string;
    featured?: boolean;
    search?: string;
  }
): Promise<Product[]> => {
  const response = await api.get<ProductsResponse>("/products", {
    params,
  });

  return response.data.products;
};

export const getProductBySlug = async (
  slug: string
): Promise<Product> => {
  const response = await api.get<ProductResponse>(
    `/products/${slug}`
  );

  return response.data.product;
};

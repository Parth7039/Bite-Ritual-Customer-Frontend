import { Suspense } from "react";
import ProductDetails from "@/components/products/ProductDetails";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

async function ProductPageContent({ params }: ProductPageProps) {
  const { slug } = await params;

  return <ProductDetails product={{ slug }} />;
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<div>Loading product...</div>}>
      <ProductPageContent params={params} />
    </Suspense>
  );
}
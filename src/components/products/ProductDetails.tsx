
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";

import {
  getProductBySlug,
  getProducts,
  canPurchaseProduct,
  getProductPurchaseLabel,
  type Product,
} from "@/services/productService";

import { useCartStore } from "@/store/cartStore";
import type { Product as CartProduct } from "@/data/products";

const categoryLabels: Record<string, string> = {
  toothpaste: "Toothpaste Tablets",
  toothbrush: "Toothbrushes",
  "tongue-care": "Tongue Scrapers",
  bundles: "Bundles",
};

const getCategoryLabel = (category: string) =>
  categoryLabels[category] ?? category;

export default function ProductDetails({
  product,
}: {
  product: { slug: string };
}) {
  const addToCart = useCartStore((state) => state.addToCart);

  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [quantity, setQuantity] = useState(1);
  const [pinCode, setPinCode] = useState("");
  const [pinMessage, setPinMessage] = useState("");
  const [activeImage, setActiveImage] = useState(0);
  const [openSection, setOpenSection] = useState<string | null>("description");
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchProductData = async () => {
      try {
        setLoading(true);
        setError("");

        const [productData, allProducts] = await Promise.all([
          getProductBySlug(product.slug),
          getProducts(),
        ]);

        if (!isMounted) return;

        setCurrentProduct(productData);

        setRelatedProducts(
          allProducts
            .filter((item) => item._id !== productData._id)
            .slice(0, 3)
        );

        setQuantity(1);
        setActiveImage(0);
        setAddedToCart(false);
      } catch (err) {
        console.error("Product details error:", err);

        if (isMounted) {
          setError("Unable to load this product. Please try again.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProductData();

    return () => {
      isMounted = false;
    };
  }, [product.slug]);

  const checkPinCode = () => {
    if (!/^[1-9][0-9]{5}$/.test(pinCode)) {
      setPinMessage("Please enter a valid 6-digit PIN code.");
      return;
    }

    setPinMessage(
      "Delivery serviceability will be available once the shipping integration is connected."
    );
  };

  const handleAddToCart = () => {
  if (
    !currentProduct ||
    !canPurchaseProduct(currentProduct)
  ) {
    return;
  }

  // Validate selected quantity.
  if (
    !Number.isSafeInteger(quantity) ||
    quantity < 1 ||
    quantity > Math.min(10, currentProduct.stock)
  ) {
    return;
  }

  // Adapt the API product to the cart format.
  const cartProduct: CartProduct = {
    id: currentProduct._id,

    slug: currentProduct.slug,

    name: currentProduct.name,

    category: getCategoryLabel(
      currentProduct.category
    ) as CartProduct["category"],

    description: currentProduct.description,

    price: currentProduct.price,

    originalPrice:
      currentProduct.compareAtPrice ?? null,

    available: true,

    featured: currentProduct.isFeatured,

    newArrival: false,

    imageLabel:
      currentProduct.name.toUpperCase(),

    image: currentProduct.images?.[0],

    ownershipType:
      currentProduct.ownershipType,
  };

  addToCart(cartProduct, quantity);

  setAddedToCart(true);

  window.setTimeout(() => {
    setAddedToCart(false);
  }, 2000);
};

  if (loading) {
    return (
      <div className="container py-32 text-center text-sm text-[#777d75]">
        Loading product...
      </div>
    );
  }

  if (error || !currentProduct) {
    return (
      <div className="container py-32 text-center">
        <h2 className="text-2xl font-semibold text-[#164e41]">
          Product unavailable
        </h2>

        <p className="mt-3 text-sm text-[#777d75]">
          {error || "This product could not be found."}
        </p>

        <Link href="/shop" className="primary-button mt-7 inline-flex">
          Back to Shop
        </Link>
      </div>
    );
  }

  const available = currentProduct.stock > 0;

  const isVendorProduct =
    currentProduct.ownershipType === "vendor";

  const canAddToCart =
    canPurchaseProduct(currentProduct);

  const images =
    currentProduct.images ?? [];

  const informationSections = [
    {
      id: "description",
      title: "Product description",
      content: currentProduct.description,
    },
    {
      id: "ingredients",
      title: "Ingredients & materials",
      content:
        "Verified ingredient and material specifications will be published here before the product becomes available.",
    },
    {
      id: "usage",
      title: "How to use",
      content:
        "Product-specific usage instructions will be provided after the final product specifications are confirmed.",
    },
    {
      id: "storage",
      title: "Care & storage",
      content:
        "Verified care, storage and handling information will be added for this product.",
    },
  ];

  return (
    <div className="container">
      <Link
        href="/shop"
        className="mb-8 inline-flex items-center gap-2 text-sm text-[#777d75] transition hover:text-[#164e41]"
      >
        <ArrowLeft size={17} />
        Back to shop
      </Link>

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Product gallery */}
        <div>
          <div className="relative flex aspect-[4/4.5] items-center justify-center overflow-hidden rounded-3xl bg-[#f1f0e8]">
            {images.length > 0 ? (
              <img
                src={images[activeImage]}
                alt={currentProduct.name}
                className="h-full w-full object-contain p-8"
              />
            ) : (
              <div className="flex h-64 w-44 items-center justify-center rounded-xl border border-[#d8d8c9] bg-[#fffdf6] p-5 shadow-lg">
                <div className="text-center">
                  <span className="text-[10px] font-semibold tracking-[0.2em] text-[#164e41]">
                    CLEAN ORAL CARE
                  </span>

                  <div className="my-8 text-4xl text-[#164e41]">
                    ✳
                  </div>

                  <p className="text-sm font-semibold text-[#292d29]">
                    {currentProduct.name}
                  </p>

                  <p className="mt-3 text-[9px] tracking-widest text-[#777d75]">
                    PRODUCT VISUAL
                  </p>
                </div>
              </div>
            )}

            <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-[10px] font-semibold tracking-wider text-[#164e41]">
              {available ? "IN STOCK" : "OUT OF STOCK"}
            </span>
          </div>

          {images.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-4">
              {images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`View product image ${index + 1}`}
                  className={`aspect-square overflow-hidden rounded-xl bg-[#f1f0e8] transition ${
                    activeImage === index
                      ? "ring-2 ring-[#164e41] ring-offset-2"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${currentProduct.name} image ${index + 1}`}
                    className="h-full w-full object-contain p-2"
                  />
                </button>
              ))}
            </div>
          )}

          {images.length === 0 && (
            <p className="mt-3 text-center text-xs text-[#858b81]">
              Temporary product visuals — final photography will replace these.
            </p>
          )}
        </div>

        {/* Product information */}
        <div>
          {isVendorProduct && (
            <span className="mt-4 inline-flex rounded-full border border-[#d9e5d5] bg-[#f1f5f0] px-3 py-1.5 text-xs font-medium text-[#164e41]">
              Marketplace Product
            </span>
          )}
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-[#164e41] sm:text-5xl">
            {currentProduct.name}
          </h1>

          <p className="mt-5 text-base leading-8 text-[#777d75]">
            {currentProduct.description}
          </p>

          <div className="mt-7 flex items-center gap-3 border-y border-[#e7e5dc] py-5">
            <span className="text-xl font-semibold text-[#292d29]">
              ₹{currentProduct.price.toLocaleString("en-IN")}
            </span>

            {currentProduct.compareAtPrice &&
              currentProduct.compareAtPrice > currentProduct.price && (
                <span className="text-sm text-[#858b81] line-through">
                  ₹{currentProduct.compareAtPrice.toLocaleString("en-IN")}
                </span>
              )}
          </div>

          {/* Availability */}
          <div className="mt-6 flex items-center gap-3">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                available ? "bg-green-600" : "bg-[#d8a84e]"
              }`}
            />

            <span className="text-sm font-medium text-[#292d29]">
              {available
                ? `${currentProduct.stock} units available`
                : "Currently unavailable"}
            </span>
          </div>

          {/* Quantity */}
          <div className="mt-8">
            <label className="text-sm font-semibold text-[#292d29]">
              Quantity
            </label>

            <div className="mt-3 inline-flex items-center rounded-full border border-[#e7e5dc]">
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={
                  !canPurchaseProduct(currentProduct) ||
                  quantity <= 1
                }
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-3 text-[#164e41] disabled:opacity-30"
              >
                <Minus size={17} />
              </button>

              <span className="min-w-10 text-center text-sm font-semibold">
                {quantity}
              </span>

              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() =>
                  setQuantity((q) =>
                    Math.min(Math.min(10, currentProduct.stock), q + 1)
                  )
                }
                disabled={
                  !canPurchaseProduct(currentProduct) ||
                  quantity >= Math.min(10, currentProduct.stock)
                }
                className="p-3 text-[#164e41] disabled:opacity-30"
              >
                <Plus size={17} />
              </button>
            </div>

            <p className="mt-2 text-xs text-[#858b81]">
              Maximum 10 units per selection, subject to stock.
            </p>
          </div>

          {/* Add to cart */}
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={
              !canPurchaseProduct(currentProduct)
            }
            className="mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-[#164e41] px-7 py-4 font-semibold text-white transition hover:bg-[#103b32] disabled:cursor-not-allowed disabled:bg-[#aab6ad]"
          >
            {addedToCart && canPurchaseProduct(currentProduct) ? (
              <>
                <Check size={19} />
                Added to Cart
              </>
            ) : (
              <>
                <ShoppingBag size={19} />

                {getProductPurchaseLabel(currentProduct)}
              </>
            )}
          </button>

{isVendorProduct && (
  <div className="mt-4 rounded-xl border border-[#d9e5d5] bg-[#f1f5f0] p-4">
    <p className="text-sm font-semibold text-[#164e41]">
      Marketplace purchasing coming soon
    </p>

    <p className="mt-2 text-xs leading-relaxed text-[#777d75]">
      This product is part of our approved
      marketplace catalogue. Online purchasing
      is not available yet.
    </p>
  </div>
)}

          <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#f7f4ec] p-4">
            <ShieldCheck
              className="mt-0.5 shrink-0 text-[#164e41]"
              size={20}
            />

            <p className="text-xs leading-6 text-[#777d75]">
              Product specifications and availability are retrieved from our
              product catalogue.
            </p>
          </div>

          {/* Delivery checker */}
          <div className="mt-8 border-t border-[#e7e5dc] pt-7">
            <div className="flex items-center gap-2">
              <Truck size={19} className="text-[#164e41]" />

              <h2 className="font-semibold text-[#292d29]">
                Check delivery availability
              </h2>
            </div>

            <div className="mt-4 flex gap-3">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="Enter 6-digit PIN code"
                value={pinCode}
                onChange={(e) => {
                  setPinCode(e.target.value.replace(/\D/g, "").slice(0, 6));
                  setPinMessage("");
                }}
                className="min-w-0 flex-1 rounded-full border border-[#e7e5dc] bg-white px-5 py-3 text-sm outline-none focus:border-[#164e41]"
              />

              <button
                type="button"
                onClick={checkPinCode}
                className="rounded-full border border-[#164e41] px-6 py-3 text-sm font-semibold text-[#164e41] transition hover:bg-[#164e41] hover:text-white"
              >
                Check
              </button>
            </div>

            {pinMessage && (
              <p
                className="mt-3 text-xs leading-6 text-[#777d75]"
                role="status"
              >
                {pinMessage}
              </p>
            )}
          </div>

          {/* Product information accordion */}
          <div className="mt-9 border-t border-[#e7e5dc]">
            {informationSections.map((section) => {
              const isOpen = openSection === section.id;

              return (
                <div
                  key={section.id}
                  className="border-b border-[#e7e5dc]"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenSection(isOpen ? null : section.id)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-semibold text-[#292d29]">
                      {section.title}
                    </span>

                    <ChevronDown
                      size={19}
                      className={`shrink-0 text-[#164e41] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <p className="pb-5 text-sm leading-7 text-[#777d75]">
                      {section.content}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Reviews */}
          <div className="mt-8 rounded-2xl bg-[#f7f4ec] p-6">
            <h2 className="font-semibold text-[#292d29]">
              Customer reviews
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#777d75]">
              Customer reviews will appear here once verified feedback is
              available.
            </p>
          </div>
        </div>
      </div>

      {/* Related products */}
      <section className="mt-24 border-t border-[#e7e5dc] pt-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-label">EXPLORE MORE</p>
            <h2 className="section-heading mt-3">You may also like.</h2>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#164e41]"
          >
            Shop all <ArrowRight size={17} />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {relatedProducts.map((item) => (
            <Link
              key={item._id}
              href={`/products/${item.slug}`}
              className="group"
            >
              <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-[#f1f0e8]">
                {item.images?.[0] ? (
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="h-full w-full object-contain p-5 transition group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-40 w-28 items-center justify-center rounded-xl bg-[#fffdf6] shadow-md transition group-hover:-translate-y-2">
                    <div className="px-3 text-center">
                      <span className="text-2xl text-[#164e41]">✳</span>

                      <p className="mt-3 text-xs font-semibold text-[#292d29]">
                        {item.name}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <h3 className="mt-4 font-semibold text-[#292d29] group-hover:text-[#164e41]">
                {item.name}
              </h3>

              <p className="mt-2 text-sm text-[#777d75]">
                ₹{item.price.toLocaleString("en-IN")}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

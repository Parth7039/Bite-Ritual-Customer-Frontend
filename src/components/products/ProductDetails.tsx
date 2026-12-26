"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Minus,
  PackageX,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import {
  VENDOR_CHECKOUT_ENABLED,
  canPurchaseProduct,
  getProductBySlug,
  getProductPurchaseLabel,
  getProducts,
  type Product,
} from "@/services/productService";
import { useCartStore } from "@/store/cartStore";
import type { Product as CartProduct } from "@/data/products";
import {
  cn,
  formatINR,
  getCategoryEyebrow,
  getCategoryLabel,
} from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Button, LinkButton } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProductCard } from "@/components/ui/ProductCard";
import { ProductStudioVisual } from "@/components/ui/ProductStudioVisual";
import { ProductDetailsSkeleton } from "@/components/ui/Skeleton";
import { StatusAlert } from "@/components/ui/StatusAlert";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  FadeIn,
  MagneticPull,
  ParallaxFrame,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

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
  const [pinIsError, setPinIsError] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [openSection, setOpenSection] = useState<string | null>("description");
  const [addedToCart, setAddedToCart] = useState(false);
  const addedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current !== null) {
        window.clearTimeout(addedTimerRef.current);
      }
    };
  }, []);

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
      setPinIsError(true);
      setPinMessage("Please enter a valid 6-digit PIN code.");
      return;
    }

    setPinIsError(false);
    setPinMessage(
      "Delivery serviceability will be available once the shipping integration is connected."
    );
  };

  const handleAddToCart = () => {
    if (!currentProduct || !canPurchaseProduct(currentProduct)) {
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
      originalPrice: currentProduct.compareAtPrice ?? null,
      available: true,
      featured: currentProduct.isFeatured,
      newArrival: false,
      imageLabel: currentProduct.name.toUpperCase(),
      image: currentProduct.images?.[0],
      ownershipType: currentProduct.ownershipType,
    };

    addToCart(cartProduct, quantity);
    setAddedToCart(true);

    if (addedTimerRef.current !== null) {
      window.clearTimeout(addedTimerRef.current);
    }

    addedTimerRef.current = window.setTimeout(() => {
      setAddedToCart(false);
    }, 2000);
  };

  if (loading) {
    return <ProductDetailsSkeleton />;
  }

  if (error || !currentProduct) {
    return (
      <div className="container py-20 sm:py-28">
        <EmptyState
          icon={<PackageX size={28} />}
          eyebrow="Product Unavailable"
          title="Product could not be found"
          description={error || "This product could not be found."}
          action={
            <LinkButton href="/shop" variant="charcoal">
              Back to Shop
            </LinkButton>
          }
        />
      </div>
    );
  }

  const available = currentProduct.stock > 0;
  const isVendorProduct = currentProduct.ownershipType === "vendor";
  const canAddToCart = canPurchaseProduct(currentProduct);
  const purchaseLabel = getProductPurchaseLabel(currentProduct);
  const images = currentProduct.images ?? [];
  const maxSelectable = Math.min(10, currentProduct.stock);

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
    <div className="bg-[#F7F4EC] py-10 sm:py-16">
      <div className="container">
        <Link
          href="/shop"
          className="mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#5D635B] transition hover:text-[#164E41]"
        >
          <ArrowLeft size={15} />
          Back to shop
        </Link>

        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
          {/* Product Gallery */}
          <ParallaxFrame offset={16} className="lg:sticky lg:top-28">
            <FadeIn>
              <div className="relative flex aspect-[4/4.3] items-center justify-center overflow-hidden rounded-2xl border border-[#252B26] bg-[#141815] p-6">
                <AnimatePresence mode="wait">
                  {images.length > 0 ? (
                    <motion.img
                      key={images[activeImage]}
                      src={images[activeImage]}
                      alt={currentProduct.name}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <motion.div
                      key="placeholder"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center justify-center"
                    >
                      <ProductStudioVisual
                        category={currentProduct.category}
                        name={currentProduct.name}
                        size="lg"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="absolute left-5 top-5">
                  <Badge variant={canAddToCart ? "lime" : "charcoal"}>
                    {available
                      ? canAddToCart
                        ? "In Stock"
                        : purchaseLabel
                      : "Out of Stock"}
                  </Badge>
                </div>
              </div>

              {images.length > 1 && (
                <div className="mt-4 grid grid-cols-4 gap-3">
                  {images.map((image, index) => (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      onClick={() => setActiveImage(index)}
                      aria-label={`View product image ${index + 1}`}
                      className={cn(
                        "aspect-square overflow-hidden rounded-xl border bg-white p-2 transition",
                        activeImage === index
                          ? "border-[#164E41] ring-2 ring-[#164E41]/30"
                          : "border-[#DCD8CC] opacity-70 hover:opacity-100"
                      )}
                    >
                      <img
                        src={image}
                        alt={`${currentProduct.name} image ${index + 1}`}
                        className="h-full w-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}

              {images.length === 0 && (
                <p className="mt-3 text-center text-xs text-[#5D635B]">
                  Temporary product visuals — final photography will replace
                  these.
                </p>
              )}
            </FadeIn>
          </ParallaxFrame>

          {/* Product Information / Buy Box */}
          <FadeIn delay={0.08}>
            <div className="rounded-2xl border border-[#DCD8CC] bg-white p-6 sm:p-9">
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="section-label">
                  <span className="h-2 w-2 rounded-full bg-[#164E41]" />
                  {getCategoryEyebrow(currentProduct.category)}
                </p>

                {isVendorProduct && (
                  <Badge
                    variant="sage"
                    className="normal-case tracking-normal text-[11px]"
                  >
                    Marketplace Product
                  </Badge>
                )}
              </div>

              <h1 className="font-display mt-3 text-4xl font-bold leading-[0.98] tracking-[-0.03em] text-[#171B18] sm:text-5xl">
                {currentProduct.name}
              </h1>

              <p className="mt-5 text-sm leading-7 text-[#5D635B] sm:text-base">
                {currentProduct.description}
              </p>

              {/* Price bar */}
              <div className="mt-7 flex flex-wrap items-baseline gap-3 border-y border-[#E5E2D8] py-5 tabular-nums">
                <span className="font-display text-3xl font-bold text-[#164E41]">
                  {formatINR(currentProduct.price)}
                </span>

                {currentProduct.compareAtPrice != null &&
                  currentProduct.compareAtPrice > currentProduct.price && (
                    <span className="text-sm text-[#5D635B] line-through">
                      {formatINR(currentProduct.compareAtPrice)}
                    </span>
                  )}
              </div>

              {/* Availability */}
              <div className="mt-6 flex items-center gap-3">
                <span
                  className={cn(
                    "h-2.5 w-2.5 rounded-full",
                    available ? "bg-emerald-600" : "bg-[#D8A84E]"
                  )}
                />
                <span className="text-sm font-semibold text-[#171B18]">
                  {available
                    ? `${currentProduct.stock} units available`
                    : "Currently unavailable"}
                </span>
              </div>

              {/* Quantity */}
              <div className="mt-7">
                <label className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5D635B]">
                  Quantity
                </label>

                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <div className="inline-flex items-center rounded-full border border-[#DCD8CC] bg-[#F7F4EC] p-1">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      disabled={!canAddToCart || quantity <= 1}
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-[#171B18] transition hover:bg-white disabled:opacity-30"
                    >
                      <Minus size={15} />
                    </button>

                    <span className="min-w-10 text-center text-sm font-bold tabular-nums">
                      {quantity}
                    </span>

                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() =>
                        setQuantity((q) => Math.min(maxSelectable, q + 1))
                      }
                      disabled={!canAddToCart || quantity >= maxSelectable}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-[#171B18] transition hover:bg-white disabled:opacity-30"
                    >
                      <Plus size={15} />
                    </button>
                  </div>

                  <p className="text-xs text-[#5D635B]">
                    Maximum 10 units per selection, subject to stock.
                  </p>
                </div>
              </div>

              {/* Add to cart */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <MagneticPull className="flex-1">
                  <Button
                    type="button"
                    size="lg"
                    variant={addedToCart && canAddToCart ? "lime" : "charcoal"}
                    onClick={handleAddToCart}
                    disabled={!canAddToCart}
                    className="w-full py-4"
                  >
                    {addedToCart && canAddToCart ? (
                      <Check size={17} />
                    ) : (
                      <ShoppingBag size={17} />
                    )}
                    {addedToCart && canAddToCart
                      ? "Added to Cart"
                      : purchaseLabel}
                  </Button>
                </MagneticPull>

                {addedToCart && canAddToCart && (
                  <LinkButton href="/cart" variant="secondary" size="lg">
                    View Bag
                  </LinkButton>
                )}
              </div>

              {isVendorProduct && !VENDOR_CHECKOUT_ENABLED && (
                <div className="mt-5 rounded-xl border border-[#C1D4BC] bg-[#EEF4EB] p-4">
                  <p className="text-sm font-bold text-[#164E41]">
                    Marketplace purchasing coming soon
                  </p>
                  <p className="mt-1.5 text-xs leading-6 text-[#5D635B]">
                    This product is part of our approved marketplace catalogue.
                    Online purchasing is not available yet.
                  </p>
                </div>
              )}

              <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#DCD8CC] bg-[#F7F4EC] p-4">
                <ShieldCheck
                  className="mt-0.5 shrink-0 text-[#164E41]"
                  size={18}
                />
                <p className="text-xs leading-6 text-[#5D635B]">
                  Product specifications and availability are retrieved from our
                  product catalogue.
                </p>
              </div>

              {/* Delivery checker */}
              <div className="mt-8 border-t border-[#E5E2D8] pt-7">
                <div className="flex items-center gap-2.5">
                  <Truck size={17} className="text-[#164E41]" />
                  <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#171B18]">
                    Check delivery availability
                  </h2>
                </div>

                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="Enter 6-digit PIN code"
                    aria-label="6-digit PIN code"
                    value={pinCode}
                    onChange={(e) => {
                      setPinCode(e.target.value.replace(/\D/g, "").slice(0, 6));
                      setPinMessage("");
                    }}
                    className="min-w-0 flex-1 rounded-full border border-[#DCD8CC] bg-[#FCFAF4] px-5 py-3 text-sm outline-none transition focus:border-[#164E41]"
                  />

                  <Button
                    type="button"
                    variant="secondary"
                    onClick={checkPinCode}
                  >
                    Check
                  </Button>
                </div>

                {pinMessage && (
                  <div className="mt-3">
                    <StatusAlert variant={pinIsError ? "error" : "info"}>
                      {pinMessage}
                    </StatusAlert>
                  </div>
                )}
              </div>

              {/* Product information accordion */}
              <div className="mt-9 border-t border-[#E5E2D8]">
                {informationSections.map((section) => {
                  const isOpen = openSection === section.id;

                  return (
                    <div
                      key={section.id}
                      className="border-b border-[#E5E2D8]"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenSection(isOpen ? null : section.id)
                        }
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left"
                      >
                        <span className="text-sm font-bold text-[#171B18] sm:text-base">
                          {section.title}
                        </span>

                        <ChevronDown
                          size={18}
                          className={cn(
                            "shrink-0 text-[#164E41] transition-transform duration-300",
                            isOpen && "rotate-180"
                          )}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24 }}
                            className="overflow-hidden"
                          >
                            <p className="pb-5 text-sm leading-7 text-[#5D635B]">
                              {section.content}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Reviews */}
              <div className="mt-8 rounded-xl border border-[#252B26] bg-[#141815] p-6 text-[#F7F4EC]">
                <h2 className="font-display text-xl font-bold text-[#C8EB78]">
                  Customer reviews
                </h2>
                <p className="mt-2 text-sm leading-6 text-white/75">
                  Customer reviews will appear here once verified feedback is
                  available.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <section className="mt-24 border-t border-[#DCD8CC] pt-16">
            <FadeIn>
              <SectionHeader
                eyebrow="Explore More"
                title={
                  <>
                    You may{" "}
                    <span className="font-editorial italic font-normal text-[#164E41]">
                      also like.
                    </span>
                  </>
                }
                action={
                  <LinkButton href="/shop" variant="charcoal" size="sm">
                    Shop all
                    <ArrowRight size={14} />
                  </LinkButton>
                }
              />
            </FadeIn>

            <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((item) => (
                <StaggerItem key={item._id}>
                  <ProductCard product={item} showActions={false} compact />
                </StaggerItem>
              ))}
            </StaggerGroup>
          </section>
        )}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { isAxiosError } from "axios";
import {
  ArrowLeft,
  Check,
  LoaderCircle,
  MapPin,
  Package,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import {
  canPurchaseProduct,
  getProductPurchaseLabel,
  getProducts,
  type Product,
} from "@/services/productService";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import {
  addAddress,
  getAccount,
  type AddressPayload,
  type CustomerAddress,
} from "@/services/accountService";
import { createOrder } from "@/services/orderService";
import { cn, formatINR, isImageSource } from "@/lib/utils";
import { AddressCard } from "@/components/ui/AddressCard";
import { AddressFormFields } from "@/components/ui/AddressFormFields";
import { Badge } from "@/components/ui/Badge";
import { Button, LinkButton } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { StatusAlert } from "@/components/ui/StatusAlert";
import { MagneticPull } from "@/components/motion/MotionPrimitives";

const emptyAddress: AddressPayload = {
  fullName: "",
  phone: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India",
  isDefault: false,
};

function CheckoutProductImage({
  image,
  name,
  label,
}: {
  image?: string;
  name: string;
  label?: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const hasImage = Boolean(image) && !imageFailed;

  return (
    <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-[#1D231E] p-2">
      {hasImage ? (
        <img
          src={image}
          alt={name}
          loading="lazy"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-contain"
        />
      ) : label ? (
        <div className="text-center">
          <Sparkles size={14} className="mx-auto text-[#C8EB78]" />
          <span className="mt-1 block line-clamp-2 text-[8px] font-bold uppercase tracking-wide text-white/70">
            {label}
          </span>
        </div>
      ) : (
        <ShoppingBag size={20} className="text-white/50" />
      )}
    </div>
  );
}

export default function CheckoutContent() {
  const router = useRouter();

  const items = useCartStore((state) => state.items);
  const hasHydrated = useCartStore((state) => state.hasHydrated);
  const clearCart = useCartStore((state) => state.clearCart);

  const authUser = useAuthStore((state) => state.user);
  const authLoading = useAuthStore((state) => state.isLoading);

  const [addresses, setAddresses] = useState<CustomerAddress[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [loadingAddresses, setLoadingAddresses] = useState(true);

  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addressForm, setAddressForm] =
    useState<AddressPayload>(emptyAddress);

  const [savingAddress, setSavingAddress] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);
  const orderSubmissionLock = useRef(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [paymentMethod] = useState<"cod">("cod");
  const [liveProducts, setLiveProducts] = useState<Record<string, Product>>({});
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [productError, setProductError] = useState("");
  const [verifiedCartKey, setVerifiedCartKey] = useState<string | null>(null);
  const [productRefreshKey, setProductRefreshKey] = useState(0);

  const cartKey = useMemo(
    () =>
      JSON.stringify([
        items.map((item) => [item.productId, item.quantity]),
        productRefreshKey,
      ]),
    [items, productRefreshKey]
  );

  const effectiveProductError = items.length > 0 ? productError : "";
  const productsVerified =
    items.length === 0 ||
    (!loadingProducts && !productError && verifiedCartKey === cartKey);

  const checkoutItems = useMemo(
    () =>
      items.map((item) => ({
        ...item,
        product: liveProducts[item.productId],
      })),
    [items, liveProducts]
  );

  const productValidationError = useMemo(() => {
    if (!productsVerified || items.length === 0) {
      return "";
    }

    const seenProducts = new Set<string>();
    let subtotalPaise = 0;

    for (const item of checkoutItems) {
      const product = item.product;

      // Verify product availability.
      if (!product) {
        return (
          `${item.name} is no longer available. ` +
          "Please remove it from your cart."
        );
      }

      // Prevent duplicate cart entries.
      if (seenProducts.has(item.productId)) {
        return (
          "Your cart contains duplicate product entries. " +
          "Please update your cart."
        );
      }

      seenProducts.add(item.productId);

      // Validate requested quantity.
      if (
        !Number.isSafeInteger(item.quantity) ||
        item.quantity < 1 ||
        item.quantity > 10
      ) {
        return (
          `Invalid quantity for ${product.name}. ` +
          "Please update your cart."
        );
      }

      // Validate platform or vendor purchasing eligibility.
      if (!canPurchaseProduct(product)) {
        return (
          `${product.name}: ` +
          `${getProductPurchaseLabel(product)}. ` +
          "Please update your cart."
        );
      }

      // Verify live inventory.
      if (product.stock < item.quantity) {
        return (
          `${product.name} has only ` +
          `${product.stock} units available. ` +
          "Please update your cart quantity."
        );
      }

      // Validate price precision.
      const scaledPrice = product.price * 100;
      const unitPricePaise = Math.round(scaledPrice);

      if (
        !Number.isSafeInteger(unitPricePaise) ||
        Math.abs(scaledPrice - unitPricePaise) >= 1e-8
      ) {
        return `Invalid selling price for ${product.name}.`;
      }

      const itemTotalPaise = unitPricePaise * item.quantity;

      if (
        !Number.isSafeInteger(itemTotalPaise) ||
        !Number.isSafeInteger(subtotalPaise + itemTotalPaise)
      ) {
        return "Your order total is invalid.";
      }

      subtotalPaise += itemTotalPaise;
    }

    return "";
  }, [checkoutItems, items.length, productsVerified]);

  const subtotal = useMemo(() => {
    const subtotalPaise = checkoutItems.reduce((acc, item) => {
      if (!item.product) {
        return acc;
      }

      const unitPricePaise = Math.round(item.product.price * 100);
      return acc + unitPricePaise * item.quantity;
    }, 0);

    return subtotalPaise / 100;
  }, [checkoutItems]);

  // Temporary shipping configuration. The backend also calculates
  // shipping independently, so these values must be kept consistent.
  const shippingCost = 0;
  const total = subtotal + shippingCost;

  useEffect(() => {
    if (authLoading) return;

    if (!authUser) {
      router.replace("/account/login?redirect=/checkout");
      return;
    }

    let active = true;

    getAccount()
      .then((response) => {
        if (!active) return;

        const savedAddresses = response.user?.addresses || [];
        setAddresses(savedAddresses);

        const defaultAddress = savedAddresses.find(
          (address) => address.isDefault
        );

        setSelectedAddressId(
          defaultAddress?._id || savedAddresses[0]?._id || ""
        );
      })
      .catch(() => {
        if (active) {
          setError("Unable to load your saved addresses. Please refresh.");
        }
      })
      .finally(() => {
        if (active) setLoadingAddresses(false);
      });

    return () => {
      active = false;
    };
  }, [authUser, authLoading, router]);

  useEffect(() => {
    if (!hasHydrated || items.length === 0) {
      return;
    }

    let active = true;

    const loadProducts = async () => {
      setVerifiedCartKey(null);
      setLoadingProducts(true);
      setProductError("");

      try {
        const products = await getProducts();

        if (!active) return;

        const productMap: Record<string, Product> = {};
        products.forEach((product) => {
          productMap[product._id] = product;
        });

        setLiveProducts(productMap);
        setVerifiedCartKey(cartKey);
      } catch {
        if (active) {
          setLiveProducts({});
          setProductError(
            "Unable to verify current product prices and stock. Please refresh and try again."
          );
        }
      } finally {
        if (active) {
          setLoadingProducts(false);
        }
      }
    };

    void loadProducts();

    return () => {
      active = false;
    };
  }, [hasHydrated, cartKey, items.length]);

  const handleAddressSave = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setSavingAddress(true);
    setError("");
    setSuccess("");

    try {
      const response = await addAddress(addressForm);
      const updatedAddresses = response.addresses || [];
      setAddresses(updatedAddresses);

      const newAddress = updatedAddresses.find(
        (address) =>
          address.fullName === addressForm.fullName &&
          address.phone === addressForm.phone &&
          address.addressLine1 === addressForm.addressLine1 &&
          address.city === addressForm.city
      );

      if (newAddress) {
        setSelectedAddressId(newAddress._id);
      } else {
        const defaultAddress = updatedAddresses.find(
          (address) => address.isDefault
        );

        if (defaultAddress) {
          setSelectedAddressId(defaultAddress._id);
        }
      }

      setAddressForm(emptyAddress);
      setShowAddressForm(false);
      setSuccess("Delivery address added successfully.");
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Unable to save address.";

      setError(message);
    } finally {
      setSavingAddress(false);
    }
  };

  const handlePlaceOrder = async () => {
    if (orderSubmissionLock.current) {
      return;
    }

    setError("");
    setSuccess("");

    if (effectiveProductError) {
      setError(effectiveProductError);
      return;
    }

    if (!productsVerified) {
      setError("Please wait while we verify product prices and stock.");
      return;
    }

    if (productValidationError) {
      setError(productValidationError);
      return;
    }

    if (!selectedAddressId) {
      setError("Please select a delivery address.");
      return;
    }

    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    orderSubmissionLock.current = true;
    setPlacingOrder(true);

    try {
      const order = await createOrder({
        items: checkoutItems.map((item) => {
          if (!item.product) {
            throw new Error(`${item.name} is no longer available.`);
          }

          return {
            productId: item.productId,
            quantity: item.quantity,
            expectedUnitPrice: item.product.price,
          };
        }),
        addressId: selectedAddressId,
        paymentMethod,
      });

      // Clear the cart only after successful order creation.
      clearCart();
      router.push(`/account/orders/${order._id}?placed=true`);
    } catch (err: unknown) {
      if (
        isAxiosError<{
          message?: string;
          code?: string;
        }>(err)
      ) {
        setError(
          err.response?.data?.message ||
            "Unable to place your order. Please try again."
        );

        // Refresh prices and stock after a conflict.
        if (err.response?.status === 409) {
          setVerifiedCartKey(null);
          setProductRefreshKey((previous) => previous + 1);
        }
      } else {
        setError(
          err instanceof Error ? err.message : "Unable to place your order."
        );
      }
    } finally {
      orderSubmissionLock.current = false;
      setPlacingOrder(false);
    }
  };

  if (!hasHydrated || authLoading || loadingAddresses) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center bg-[#F7F4EC]">
        <div className="text-center">
          <LoaderCircle
            className="mx-auto animate-spin text-[#164E41]"
            size={30}
          />
          <p className="mt-4 text-sm text-[#5D635B]">
            Preparing your checkout...
          </p>
        </div>
      </div>
    );
  }

  if (!authUser) return null;

  if (items.length === 0) {
    return (
      <section className="flex min-h-[65vh] items-center justify-center bg-[#F7F4EC] px-4 py-16">
        <EmptyState
          icon={<ShoppingBag size={28} />}
          eyebrow="Checkout"
          title="Your cart is empty"
          description="Add some products to your cart before proceeding to checkout."
          action={
            <LinkButton href="/shop" variant="charcoal" size="lg">
              Explore products
            </LinkButton>
          }
        />
      </section>
    );
  }

  const activeAlert =
    error || effectiveProductError || productValidationError || success;
  const isErrorAlert = !!(
    error ||
    effectiveProductError ||
    productValidationError
  );

  return (
    <section className="min-h-screen bg-[#F7F4EC] py-12 sm:py-16">
      <div className="container max-w-6xl">
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#5D635B] transition hover:text-[#164E41]"
        >
          <ArrowLeft size={15} />
          Back to cart
        </Link>

        <div className="mt-6 flex flex-col justify-between gap-6 border-b border-[#DCD8CC] pb-7 md:flex-row md:items-end">
          <div>
            <p className="section-label">
              <span className="h-2 w-2 rounded-full bg-[#164E41]" />
              Almost There
            </p>
            <h1 className="font-display mt-3 text-4xl font-bold tracking-[-0.03em] text-[#171B18] sm:text-5xl">
              Checkout
            </h1>
            <p className="mt-2 text-sm text-[#5D635B]">
              Confirm your delivery details and place your order.
            </p>
          </div>

          <ol className="flex flex-wrap items-center gap-2.5 text-xs font-bold uppercase tracking-[0.12em]">
            <li className="inline-flex items-center gap-2 rounded-full bg-[#141815] px-4 py-2 text-[#C8EB78]">
              <span>01</span> Delivery
            </li>
            <li className="inline-flex items-center gap-2 rounded-full border border-[#164E41] bg-[#D9E5D5] px-4 py-2 text-[#164E41]">
              <span>02</span> Payment
            </li>
            <li className="inline-flex items-center gap-2 rounded-full border border-[#DCD8CC] bg-white px-4 py-2 text-[#5D635B]">
              <span>03</span> Review
            </li>
          </ol>
        </div>

        {activeAlert && (
          <div className="mt-7">
            <StatusAlert variant={isErrorAlert ? "error" : "success"}>
              {activeAlert}
            </StatusAlert>
          </div>
        )}

        <div className="mt-9 grid gap-8 lg:grid-cols-[1fr_410px] lg:items-start">
          <div className="space-y-8">
            {/* Delivery address */}
            <div className="rounded-2xl border border-[#DCD8CC] bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ECE8DC] pb-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#164E41] text-[#C8EB78]">
                    <MapPin size={19} />
                  </div>

                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#171B18]">
                      Delivery address
                    </h2>
                    <p className="mt-0.5 text-xs text-[#5D635B]">
                      Where should we deliver your order?
                    </p>
                  </div>
                </div>

                <Button
                  size="sm"
                  variant="charcoal"
                  onClick={() => {
                    setAddressForm({
                      ...emptyAddress,
                      isDefault: addresses.length === 0,
                    });
                    setShowAddressForm(!showAddressForm);
                    setError("");
                    setSuccess("");
                  }}
                >
                  <Plus size={14} />
                  {showAddressForm ? "Close form" : "Add new"}
                </Button>
              </div>

              {addresses.length === 0 && !showAddressForm && (
                <div className="mt-7 rounded-2xl border border-dashed border-[#C7C2B4] bg-[#FCFAF4] px-5 py-10 text-center">
                  <MapPin className="mx-auto text-[#5D635B]" size={24} />
                  <p className="mt-3 font-semibold text-[#171B18]">
                    No delivery address found
                  </p>
                  <p className="mt-1 text-sm text-[#5D635B]">
                    Add an address to continue.
                  </p>
                </div>
              )}

              <div className="mt-6 space-y-4">
                {addresses.map((address) => {
                  const selected = selectedAddressId === address._id;

                  return (
                    <AddressCard
                      key={address._id}
                      address={address}
                      selected={selected}
                      onSelect={() => {
                        setSelectedAddressId(address._id);
                        setError("");
                      }}
                      rightIndicator={
                        <span
                          className={cn(
                            "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition",
                            selected
                              ? "border-[#164E41] bg-[#164E41] text-[#C8EB78]"
                              : "border-[#C8C8BD] bg-white"
                          )}
                        >
                          {selected && <Check size={12} />}
                        </span>
                      }
                    />
                  );
                })}
              </div>

              {/* Add address form */}
              {showAddressForm && (
                <form
                  onSubmit={handleAddressSave}
                  className="mt-7 border-t border-[#DCD8CC] pt-7"
                >
                  <h3 className="font-display text-2xl font-bold text-[#171B18]">
                    New delivery address
                  </h3>

                  <div className="mt-5">
                    <AddressFormFields
                      addressForm={addressForm}
                      onChange={setAddressForm}
                      idPrefix="checkout"
                    />
                  </div>

                  <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <Button
                      variant="ghost"
                      onClick={() => setShowAddressForm(false)}
                    >
                      Cancel
                    </Button>

                    <Button
                      type="submit"
                      variant="charcoal"
                      loading={savingAddress}
                    >
                      {savingAddress ? "Saving address..." : "Save address"}
                    </Button>
                  </div>
                </form>
              )}
            </div>

            {/* Payment method */}
            <div className="rounded-2xl border border-[#DCD8CC] bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3.5 border-b border-[#ECE8DC] pb-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#164E41] text-[#C8EB78]">
                  <ShieldCheck size={19} />
                </div>

                <div>
                  <h2 className="font-display text-2xl font-bold text-[#171B18]">
                    Payment method
                  </h2>
                  <p className="mt-0.5 text-xs text-[#5D635B]">
                    Choose how you want to pay.
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-[#164E41] bg-[#EEF4EB] p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-bold text-[#171B18]">
                      Cash on Delivery
                    </p>
                    <p className="mt-1 text-sm text-[#5D635B]">
                      Pay when your order arrives.
                    </p>
                  </div>

                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#164E41] bg-[#164E41] text-[#C8EB78]">
                    <Check size={12} />
                  </span>
                </div>
              </div>

              <p className="mt-4 text-xs leading-5 text-[#5D635B]">
                Online payments will be available after secure payment gateway
                integration.
              </p>
            </div>
          </div>

          {/* High-Contrast Charcoal Order Summary */}
          <aside className="rounded-2xl border border-[#252B26] bg-[#141815] p-6 text-[#F7F4EC] shadow-xl sm:p-7 lg:sticky lg:top-28">
            <div className="flex items-center gap-3 border-b border-white/12 pb-4">
              <Package size={18} className="text-[#C8EB78]" />
              <h2 className="font-display text-2xl font-bold text-[#F7F4EC]">
                Order Summary
              </h2>
            </div>

            <div className="mt-6 space-y-5">
              {checkoutItems.map((item) => {
                const thumbUrl =
                  item.product?.images?.[0] ||
                  item.image ||
                  (isImageSource(item.imageLabel) ? item.imageLabel : "");

                return (
                  <div key={item.productId} className="flex gap-4">
                    <CheckoutProductImage
                      key={thumbUrl || item.productId}
                      image={thumbUrl}
                      name={item.product?.name || item.name}
                      label={item.imageLabel}
                    />

                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-[#F7F4EC]">
                        {item.product?.name || item.name}
                      </p>

                      {item.product?.ownershipType === "vendor" && (
                        <Badge
                          variant="sage"
                          className="mt-1 normal-case tracking-normal text-[10px]"
                        >
                          Marketplace Product
                        </Badge>
                      )}

                      <p className="mt-1 text-xs text-white/60">
                        Quantity: {item.quantity}
                      </p>

                      <p className="mt-2 text-sm font-bold text-[#C8EB78] tabular-nums">
                        {item.product
                          ? formatINR(item.product.price * item.quantity, 2)
                          : "Price Unavailable"}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 space-y-3.5 border-t border-white/12 pt-6 text-sm">
              <div className="flex justify-between text-white/70">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatINR(subtotal, 2)}</span>
              </div>

              <div className="flex justify-between text-white/70">
                <span>Shipping</span>
                <span>
                  {shippingCost === 0 ? "Free" : formatINR(shippingCost, 2)}
                </span>
              </div>

              <div className="flex justify-between border-t border-white/12 pt-4 text-base font-bold text-white">
                <span>Total</span>
                <span className="font-display text-2xl text-[#C8EB78] tabular-nums">
                  {formatINR(total, 2)}
                </span>
              </div>
            </div>

            <MagneticPull className="mt-7 w-full">
              <Button
                type="button"
                variant="lime"
                size="lg"
                onClick={handlePlaceOrder}
                loading={placingOrder}
                disabled={
                  placingOrder ||
                  !productsVerified ||
                  !!effectiveProductError ||
                  !!productValidationError ||
                  !selectedAddressId ||
                  showAddressForm ||
                  items.length === 0
                }
                className="w-full py-4"
              >
                {placingOrder ? (
                  "Placing order..."
                ) : effectiveProductError ? (
                  "Verification failed"
                ) : !productsVerified ? (
                  "Verifying products..."
                ) : (
                  <>
                    Place order
                    <Check size={17} />
                  </>
                )}
              </Button>
            </MagneticPull>

            {showAddressForm && (
              <p className="mt-3 text-center text-xs text-white/65">
                Save or cancel the new address form above before placing your
                order.
              </p>
            )}

            <p className="mt-4 text-center text-xs leading-5 text-white/60">
              Your final amount is calculated and verified by our server.
            </p>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-white/65">
              <ShieldCheck size={15} className="text-[#C8EB78]" />
              <span>Secure checkout</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

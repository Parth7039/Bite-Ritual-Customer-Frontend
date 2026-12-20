
"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  getProducts,
  canPurchaseProduct,
  getProductPurchaseLabel,
  type Product,
} from "@/services/productService";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { isAxiosError } from "axios";
import {
  MapPin,
  Plus,
  Check,
  ArrowLeft,
  ShieldCheck,
  Package,
  LoaderCircle,
  ShoppingBag,
} from "lucide-react";

import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import {
  getAccount,
  addAddress,
  type CustomerAddress,
  type AddressPayload,
} from "@/services/accountService";
import { createOrder } from "@/services/orderService";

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

const fieldClass =
  "mt-2 w-full rounded-xl border border-[#e7e5dc] bg-white px-4 py-3 text-sm text-[#292d29] outline-none transition focus:border-[#164e41]";

const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);

  function CheckoutProductImage({
  image,
  name,
  label,
}: {
  image?: string;
  name: string;
  label?: string;
}) {
  const [imageFailed, setImageFailed] =
    useState(false);

  return (
    <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#f7f4ec]">
      {image && !imageFailed ? (
        <img
          src={image}
          alt={name}
          loading="lazy"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-contain p-1"
        />
      ) : (
        <span className="px-2 text-center text-[10px] tracking-wider text-[#777d75]">
          {label || name}
        </span>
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
  const [liveProducts, setLiveProducts] = useState<
  Record<string, Product>
>({});

    const [loadingProducts, setLoadingProducts] = useState(true);
    const [productError, setProductError] = useState("");
    const [verifiedCartKey, setVerifiedCartKey] =
  useState<string | null>(null);

const [productRefreshKey, setProductRefreshKey] =
  useState(0);

const cartKey = useMemo(
  () =>
    JSON.stringify([
      items.map((item) => [
        item.productId,
        item.quantity,
      ]),

      productRefreshKey,
    ]),
  [items, productRefreshKey]
);

const productsVerified =
  !loadingProducts &&
  !productError &&
  verifiedCartKey === cartKey;

  const checkoutItems = useMemo(
  () =>
    items.map((item) => ({
      ...item,
      product: liveProducts[item.productId],
    })),
  [items, liveProducts]
);

const productValidationError = useMemo(() => {
  if (!productsVerified) {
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

    const itemTotalPaise =
      unitPricePaise * item.quantity;

    if (
      !Number.isSafeInteger(itemTotalPaise) ||
      !Number.isSafeInteger(
        subtotalPaise + itemTotalPaise
      )
    ) {
      return "Your order total is invalid.";
    }

    subtotalPaise += itemTotalPaise;
  }

  return "";
}, [checkoutItems, productsVerified]);

const subtotal = useMemo(() => {
  const subtotalPaise = checkoutItems.reduce(
    (total, item) => {
      if (!item.product) {
        return total;
      }

      const unitPricePaise = Math.round(
        item.product.price * 100
      );

      return (
        total +
        unitPricePaise * item.quantity
      );
    },
    0
  );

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
  if (!hasHydrated) {
    return;
  }

  setVerifiedCartKey(null);

  if (items.length === 0) {
    setLiveProducts({});
    setLoadingProducts(false);
    setProductError("");
    return;
  }

  let active = true;

  const loadProducts = async () => {
    setLoadingProducts(true);
    setProductError("");

    try {
      const products = await getProducts();

      if (!active) {
        return;
      }

      const productMap: Record<string, Product> = {};

      products.forEach((product) => {
        productMap[product._id] = product;
      });

      setLiveProducts(productMap);

      // Mark this exact cart state as verified.
      setVerifiedCartKey(cartKey);
    } catch {
      if (active) {
        setLiveProducts({});

        setProductError(
          "Unable to verify current product prices " +
          "and stock. Please refresh and try again."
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

      // Select the newly added address.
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

  if (productError) {
    setError(productError);
    return;
  }

  if (!productsVerified) {
    setError(
      "Please wait while we verify product prices and stock."
    );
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
          throw new Error(
            `${item.name} is no longer available.`
          );
        }

        return {
          productId: item.productId,

          quantity: item.quantity,

          expectedUnitPrice:
            item.product.price,
        };
      }),

      addressId: selectedAddressId,

      paymentMethod,
    });

    // Clear the cart only after successful order creation.
    clearCart();

    router.push(
      `/account/orders/${order._id}?placed=true`
    );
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

        setProductRefreshKey(
          (previous) => previous + 1
        );
      }
    } else {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to place your order."
      );
    }
  } finally {
    orderSubmissionLock.current = false;

    setPlacingOrder(false);
  }
};

  if (!hasHydrated || authLoading || loadingAddresses) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#f7f4ec]">
        <div className="text-center">
          <LoaderCircle
            className="mx-auto animate-spin text-[#164e41]"
            size={30}
          />
          <p className="mt-4 text-sm text-[#777d75]">
            Preparing your checkout...
          </p>
        </div>
      </div>
    );
  }

  if (!authUser) return null;

  if (items.length === 0) {
    return (
      <section className="flex min-h-[65vh] items-center justify-center bg-[#f7f4ec] px-5 py-16">
        <div className="max-w-md text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#d9e5d5] text-[#164e41]">
            <ShoppingBag size={27} />
          </div>

          <h1 className="mt-6 text-3xl font-semibold text-[#292d29]">
            Your cart is empty
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#777d75]">
            Add some products to your cart before proceeding to checkout.
          </p>

          <Link
            href="/shop"
            className="mt-7 inline-flex rounded-full bg-[#164e41] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#103b32]"
          >
            Explore products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#f7f4ec] px-5 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#777d75] transition hover:text-[#164e41]"
        >
          <ArrowLeft size={16} />
          Back to cart
        </Link>

        <div className="mt-7">
          <p className="section-label">ALMOST THERE</p>

          <h1 className="mt-3 text-3xl font-semibold text-[#292d29] sm:text-4xl">
            Checkout
          </h1>

          <p className="mt-2 text-sm text-[#777d75]">
            Confirm your delivery details and place your order.
          </p>
        </div>

        {(error || success || productError || productValidationError) && (
          <div
            role="alert"
            className={`mt-7 rounded-xl p-4 text-sm ${
              error || productError || productValidationError
                ? "bg-red-50 text-red-700"
                : "bg-[#e7f0e5] text-[#164e41]"
            }`}
          >
            {error || productError || productValidationError || success}
          </div>
        )}

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_390px]">
          <div className="space-y-8">
            {/* Delivery address */}
            <div className="rounded-3xl bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d9e5d5] text-[#164e41]">
                    <MapPin size={20} />
                  </div>

                  <div>
                    <h2 className="text-lg font-semibold text-[#292d29]">
                      Delivery address
                    </h2>
                    <p className="mt-1 text-xs text-[#777d75]">
                      Where should we deliver your order?
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setAddressForm({
                      ...emptyAddress,
                      isDefault: addresses.length === 0,
                    });
                    setShowAddressForm(!showAddressForm);
                    setError("");
                    setSuccess("");
                  }}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#164e41] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#103b32]"
                >
                  <Plus size={14} />
                  Add new
                </button>
              </div>

              {addresses.length === 0 && !showAddressForm && (
                <div className="mt-7 rounded-2xl border border-dashed border-[#d9d8ce] px-5 py-8 text-center">
                  <MapPin
                    className="mx-auto text-[#777d75]"
                    size={25}
                  />
                  <p className="mt-3 font-medium text-[#292d29]">
                    No delivery address found
                  </p>
                  <p className="mt-1 text-sm text-[#777d75]">
                    Add an address to continue.
                  </p>
                </div>
              )}

              <div className="mt-7 space-y-4">
                {addresses.map((address) => {
                  const selected =
                    selectedAddressId === address._id;

                  return (
                    <button
                      type="button"
                      key={address._id}
                      onClick={() => {
                        setSelectedAddressId(address._id);
                        setError("");
                      }}
                      className={`w-full rounded-2xl border p-5 text-left transition ${
                        selected
                          ? "border-[#164e41] bg-[#f4f8f2]"
                          : "border-[#e7e5dc] hover:border-[#b7c9b7]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-semibold text-[#292d29]">
                              {address.fullName}
                            </p>

                            {address.isDefault && (
                              <span className="rounded-full bg-[#d9e5d5] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#164e41]">
                                Default
                              </span>
                            )}
                          </div>

                          <p className="mt-3 text-sm leading-6 text-[#777d75]">
                            {address.addressLine1}
                            {address.addressLine2 &&
                              `, ${address.addressLine2}`}
                            <br />
                            {address.city}, {address.state} -{" "}
                            {address.postalCode}
                            <br />
                            {address.country}
                          </p>

                          <p className="mt-2 text-sm text-[#777d75]">
                            Phone: {address.phone}
                          </p>
                        </div>

                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            selected
                              ? "border-[#164e41] bg-[#164e41] text-white"
                              : "border-[#c8c8bd]"
                          }`}
                        >
                          {selected && <Check size={13} />}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Add address form */}
              {showAddressForm && (
                <form
                  onSubmit={handleAddressSave}
                  className="mt-7 border-t border-[#e7e5dc] pt-7"
                >
                  <h3 className="text-lg font-semibold text-[#292d29]">
                    New delivery address
                  </h3>

                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    {(
                      [
                        ["fullName", "Full name"],
                        ["phone", "Phone number"],
                        ["addressLine1", "Address line 1"],
                        ["addressLine2", "Address line 2 (optional)"],
                        ["city", "City"],
                        ["state", "State"],
                        ["postalCode", "PIN code"],
                        ["country", "Country"],
                      ] as const
                    ).map(([key, label]) => (
                      <div key={key}>
                        <label className="text-sm font-medium text-[#292d29]">
                          {label}
                        </label>

                        <input
                          className={fieldClass}
                          value={addressForm[key] || ""}
                          onChange={(event) =>
                            setAddressForm({
                              ...addressForm,
                              [key]: event.target.value,
                            })
                          }
                          required={key !== "addressLine2"}
                          maxLength={
                            key === "addressLine1" ? 150 : 80
                          }
                        />
                      </div>
                    ))}
                  </div>

                  <label className="mt-5 flex items-center gap-3 text-sm text-[#292d29]">
                    <input
                      type="checkbox"
                      checked={addressForm.isDefault}
                      onChange={(event) =>
                        setAddressForm({
                          ...addressForm,
                          isDefault: event.target.checked,
                        })
                      }
                      className="h-4 w-4 accent-[#164e41]"
                    />
                    Set as default address
                  </label>

                  <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <button
                      type="button"
                      onClick={() => setShowAddressForm(false)}
                      className="rounded-full border border-[#e7e5dc] px-6 py-3 text-sm font-semibold text-[#292d29]"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={savingAddress}
                      className="rounded-full bg-[#164e41] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#103b32] disabled:opacity-50"
                    >
                      {savingAddress
                        ? "Saving address..."
                        : "Save address"}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Payment method */}
            <div className="rounded-3xl bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d9e5d5] text-[#164e41]">
                  <ShieldCheck size={20} />
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-[#292d29]">
                    Payment method
                  </h2>
                  <p className="mt-1 text-xs text-[#777d75]">
                    Choose how you want to pay.
                  </p>
                </div>
              </div>

              <div className="mt-7 rounded-2xl border border-[#164e41] bg-[#f4f8f2] p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-[#292d29]">
                      Cash on Delivery
                    </p>
                    <p className="mt-1 text-sm text-[#777d75]">
                      Pay when your order arrives.
                    </p>
                  </div>

                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#164e41] bg-[#164e41] text-white">
                    <Check size={13} />
                  </span>
                </div>
              </div>

              <p className="mt-4 text-xs leading-5 text-[#777d75]">
                Online payments will be available after secure payment
                gateway integration.
              </p>
            </div>
          </div>

          {/* Order summary */}
          <aside className="h-fit rounded-3xl bg-white p-6 sm:p-7 lg:sticky lg:top-28">
            <div className="flex items-center gap-3">
              <Package size={20} className="text-[#164e41]" />
              <h2 className="text-lg font-semibold text-[#292d29]">
                Order summary
              </h2>
            </div>

            <div className="mt-6 space-y-5">
              {checkoutItems.map((item) => (
                <div
                  key={item.productId}
                  className="flex gap-4"
                >
                  <CheckoutProductImage
                    key={
                      item.product?.images?.[0] ||
                      item.image ||
                      item.productId
                    }
                    image={
                      item.product?.images?.[0] ||
                      item.image
                    }
                    name={
                      item.product?.name ||
                      item.name
                    }
                    label={item.imageLabel}
                  />

                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-[#292d29]">
                      {item.product?.name || item.name}
                    </p>
                    {item.product?.ownershipType === "vendor" && (
                      <span className="mt-1 inline-block rounded-full bg-[#d9e5d5] px-2 py-0.5 text-[10px] font-medium text-[#164e41]">
                        Marketplace Product
                      </span>
                    )}
                    <p className="mt-1 text-xs text-[#777d75]">
                      Quantity: {item.quantity}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-[#164e41]">
                      {item.product
                      ? formatPrice(item.product.price * item.quantity)
                      : "Price Unavailable"
                      }
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 space-y-4 border-t border-[#e7e5dc] pt-6 text-sm">
              <div className="flex justify-between text-[#777d75]">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              <div className="flex justify-between text-[#777d75]">
                <span>Shipping</span>
                <span>
                  {shippingCost === 0
                    ? "Free"
                    : formatPrice(shippingCost)}
                </span>
              </div>

              <div className="flex justify-between border-t border-[#e7e5dc] pt-5 text-base font-semibold text-[#292d29]">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePlaceOrder}
              disabled={
                placingOrder ||
                !productsVerified ||
                !!productError ||
                !!productValidationError ||
                !selectedAddressId ||
                items.length === 0
              }
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#164e41] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#103b32] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {placingOrder ? (
                <>
                  <LoaderCircle size={17} className="animate-spin" />
                  Placing order...
                </>
              ) : (
                <>
                  {productError
                    ? "Verification failed"
                    : !productsVerified
                      ? "Verifying products..."
                      : "Place order"}
                  <Check size={17} />
                </>
              )}
            </button>

            <p className="mt-4 text-center text-xs leading-5 text-[#777d75]">
              Your final amount is calculated and verified by our server.
            </p>

            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-[#777d75]">
              <ShieldCheck size={15} />
              Secure checkout
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

"use client";
import { useEffect, useState } from "react";
import {
  getProducts,
  canPurchaseProduct,
  type Product,
} from "@/services/productService";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CircleHelp,
  Package,
  Sparkles,
} from "lucide-react";


export function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchFeaturedProducts = async () => {
      try {
        const data = await getProducts({ featured: true });

        if (isMounted) {
          setProducts(data);
        }
      } catch (err) {
        console.error("Failed to load featured products:", err);

        if (isMounted) {
          setError("Unable to load featured products.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchFeaturedProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  const getCategoryLabel = (category: Product["category"]) => {
    const labels: Record<Product["category"], string> = {
      toothpaste: "DAILY ORAL CARE",
      toothbrush: "EVERYDAY ESSENTIAL",
      "tongue-care": "DAILY ESSENTIAL",
      bundles: "CURATED BUNDLE",
    };

    return labels[category];
  };

  return (
    <section id="featured" className="section-padding bg-white">
      <div className="container">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-label">THE COLLECTION</p>
            <h2 className="section-heading mt-3">
              Everyday essentials, <br />
              thoughtfully considered.
            </h2>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 font-medium text-[#164e41] transition-all hover:gap-3"
          >
            Explore all products <ArrowRight size={18} />
          </Link>
        </div>

        {loading ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="aspect-[4/4.5] animate-pulse rounded-2xl bg-[#f1f0e8]"
              />
            ))}
          </div>
        ) : error ? (
          <p className="mt-12 text-center text-sm text-red-600">
            {error}
          </p>
        ) : products.length === 0 ? (
          <p className="mt-12 text-center text-sm text-[#777d75]">
            Featured products will appear here soon.
          </p>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.slice(0, 3).map((product) => (
              <Link
                key={product._id}
                href={`/products/${product.slug}`}
                className="group"
              >
                <div className="relative flex aspect-[4/4.5] items-center justify-center overflow-hidden rounded-2xl bg-[#f1f0e8]">
                  {product.images?.length > 0 ? (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="relative flex h-52 w-36 items-center justify-center rounded-xl border border-[#d8d8c9] bg-[#fffdf6] shadow-lg transition-transform duration-500 group-hover:-translate-y-2">
                      <div className="absolute inset-x-3 top-4 h-px bg-[#d8d8c9]" />

                      <div className="px-4 text-center">
                        <span className="text-[9px] font-semibold tracking-[0.2em] text-[#164e41]">
                          CLEAN ORAL CARE
                        </span>

                        <div className="my-5 flex justify-center">
                          <Sparkles
                            size={27}
                            className="text-[#164e41]"
                          />
                        </div>

                        <p className="text-sm font-semibold text-[#292d29]">
                          {product.name}
                        </p>

                        <p className="mt-2 text-[9px] tracking-widest text-[#777d75]">
                          EVERYDAY ESSENTIAL
                        </p>
                      </div>
                    </div>
                  )}

                  <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-medium tracking-wider text-[#164e41]">
                    {product.stock <= 0
                      ? "OUT OF STOCK"
                      : product.ownershipType === "vendor"
                        ? "COMING SOON"
                        : canPurchaseProduct(product)
                          ? "AVAILABLE"
                          : "UNAVAILABLE"}
                  </span>
                </div>

                <div className="mt-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-[#858b81]">
                      {getCategoryLabel(product.category)}
                    </p>

                    {product.ownershipType === "vendor" && (
                      <span className="rounded-full border border-[#d9e5d5] bg-[#f1f5f0] px-2.5 py-1 text-[10px] font-medium text-[#164e41]">
                        Marketplace Product
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 text-xl font-semibold text-[#292d29] transition-colors group-hover:text-[#164e41]">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#777d75]">
                    {product.description}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2">

                    <span className="font-semibold text-[#164e41]">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>

                    {product.compareAtPrice != null &&
                      product.compareAtPrice > product.price && (
                        <span className="text-sm text-[#858b81] line-through">
                          ₹{product.compareAtPrice.toLocaleString("en-IN")}
                        </span>
                    )}

                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}


export function BrandIntroduction() {
  return (
    <section className="section-padding bg-[#f7f4ec]">
      <div className="container grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="section-label">A MORE THOUGHTFUL ROUTINE</p>
          <h2 className="section-heading mt-4">
            Oral care deserves
            <br />
            a little more thought.
          </h2>
          <p className="mt-6 max-w-lg leading-8 text-[#777d75]">
            Your everyday routine is made up of small choices. We are building
            an oral-care collection that makes it easier to explore new
            formats, understand what goes into your products, and find
            essentials that work for your routine.
          </p>

          <Link
            href="/about"
            className="primary-button mt-8 inline-flex items-center gap-3"
          >
            Discover our story <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-3xl bg-[#d9e5d5] p-8">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-[#164e41]/10" />
          <div className="absolute -bottom-20 -left-12 h-64 w-64 rounded-full border border-[#164e41]/10" />

          <div className="relative max-w-sm text-center">
            <Sparkles
              size={38}
              strokeWidth={1.2}
              className="mx-auto text-[#164e41]"
            />
            <p className="mt-6 text-3xl font-semibold leading-snug text-[#164e41]">
              Small choices.
              <br />
              Thoughtful routines.
            </p>
            <p className="mt-4 text-sm text-[#526b5d]">
              A fresh perspective on everyday oral care.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BenefitsSection() {
  const benefits = [
    {
      icon: <Sparkles size={23} />,
      title: "Thoughtful product formats",
      description:
        "Explore toothpaste tablets and other everyday oral-care essentials.",
    },
    {
      icon: <BookOpen size={23} />,
      title: "Information that helps",
      description:
        "Learn about ingredients, product formats and how to use them.",
    },
    {
      icon: <Package size={23} />,
      title: "A considered collection",
      description:
        "Discover complementary essentials together in one place.",
    },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-label">WHY EXPLORE US</p>
          <h2 className="section-heading mt-3">
            A simpler way to explore oral care.
          </h2>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#d9e5d5] text-[#164e41]">
                {benefit.icon}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-[#292d29]">
                {benefit.title}
              </h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-[#777d75]">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StarterKitSection() {
  return (
    <section className="section-padding bg-[#164e41] text-white">
      <div className="container grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#d9e5d5]">
            YOUR ROUTINE, TOGETHER
          </p>
          <h2 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
            Meet your everyday
            <br />
            oral-care essentials.
          </h2>
          <p className="mt-6 max-w-lg leading-8 text-white/70">
            A starter kit is planned as a convenient way to explore the
            collection. Final contents and availability will be announced
            soon.
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f7f4ec] px-7 py-4 font-semibold text-[#164e41] transition hover:bg-white"
          >
            Explore the collection <ArrowRight size={18} />
          </Link>
        </div>

        <div className="flex min-h-[300px] items-center justify-center rounded-3xl bg-[#d9e5d5] p-8">
          <div className="grid grid-cols-2 gap-4">
            {["Toothpaste Tablets", "Bamboo Brush", "Tongue Scraper", "Your Routine"].map(
              (item) => (
                <div
                  key={item}
                  className="flex h-28 w-32 items-center justify-center rounded-xl border border-[#164e41]/10 bg-[#fffdf6] p-3 text-center text-sm font-medium text-[#164e41] shadow-sm"
                >
                  {item}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FAQPreview() {
  const questions = [
    "What are toothpaste tablets?",
    "What is hydroxyapatite?",
    "How do I use toothpaste tablets?",
    "Which products should I start with?",
  ];

  return (
    <section className="section-padding bg-[#f7f4ec]">
      <div className="container grid gap-10 lg:grid-cols-2">
        <div>
          <p className="section-label">NEED TO KNOW MORE?</p>
          <h2 className="section-heading mt-3">
            A few questions,
            <br />
            answered.
          </h2>
          <p className="mt-5 max-w-md leading-7 text-[#777d75]">
            Get familiar with the products, ingredients and routines before
            choosing your essentials.
          </p>
          <Link
            href="/faq"
            className="mt-7 inline-flex items-center gap-2 font-semibold text-[#164e41]"
          >
            Visit FAQs <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="divide-y divide-[#deded2]">
          {questions.map((question) => (
            <Link
              key={question}
              href="/faq"
              className="flex items-center justify-between gap-4 py-5 text-left text-[#292d29] transition hover:text-[#164e41]"
            >
              <span className="font-medium">{question}</span>
              <CircleHelp size={19} className="shrink-0 text-[#164e41]" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

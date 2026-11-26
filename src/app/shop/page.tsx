"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import { products, getTotalProductStock } from "../../lib/products";

const categories = [
  "All",
  "Women's Wear",
  "Men's Wear",
  "Accessories",
];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [quickView, setQuickView] =
    useState<(typeof products)[number] | null>(null);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    if (sort === "price-low") {
      result = [...result].sort((a, b) => a.price - b.price);
    }

    if (sort === "price-high") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    if (sort === "name") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [activeCategory, search, sort]);

  return (
    <main className="min-h-screen bg-[#F4F0E7] text-[#20231F]">
      <Navbar />

      {/* Editorial shop introduction */}
      <section className="relative isolate overflow-hidden border-b border-[#DED8CC] bg-[#F1E8D9]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-36 h-[440px] w-[440px] rounded-full border border-[#A47B50]/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-20 h-[300px] w-[300px] rounded-full border border-[#A47B50]/10"
        />

        <div className="relative mx-auto max-w-[1500px] px-5 pb-14 pt-16 sm:px-8 md:px-12 md:pb-20 md:pt-24">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-9 bg-[#A47B50]" />
            <p className="text-[9px] font-semibold uppercase tracking-[3px] text-[#A47B50]">
              Discover ZEMA
            </p>
          </div>

          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-4xl">
              <h1 className="font-serif text-[clamp(3.2rem,8vw,7.5rem)] leading-[0.94] tracking-[-0.055em] text-[#20231F]">
                The Collection
                <span className="italic text-[#A47B50]">.</span>
              </h1>
              <p className="mt-6 max-w-xl text-sm leading-7 text-[#77756E] md:text-base">
                Explore contemporary fashion and accessories. Find pieces
                that express your own style.
              </p>
            </div>

            <div className="flex flex-col gap-2 md:items-end md:pb-2">
              <p className="text-[9px] uppercase tracking-[2.5px] text-[#77756E]">
                ZEMA ዜማ
              </p>
              <p className="font-serif text-lg italic text-[#A47B50]">
                Contemporary Ethiopian Fashion
              </p>
            </div>
          </div>

          <div className="mt-12 flex h-[3px] w-full max-w-[560px] overflow-hidden">
            <span className="w-1/3 bg-[#078930]" />
            <span className="w-1/3 bg-[#FCDD09]" />
            <span className="w-1/3 bg-[#DA121A]" />
          </div>
        </div>
      </section>

      {/* Product catalogue */}
      <section className="px-5 pb-24 pt-12 sm:px-8 md:px-12 md:pt-16">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-8 flex flex-col gap-6 border-b border-[#DED8CC] pb-7 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="relative flex h-7 w-7 rotate-45 items-center justify-center border border-[#A47B50]/70">
                  <span className="-rotate-45 font-serif text-[13px] italic text-[#A47B50]">
                    Z
                  </span>
                </span>
                <p className="text-[9px] font-semibold uppercase tracking-[2.7px] text-[#A47B50]">
                  A considered selection
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((category) => {
                  const active = activeCategory === category;

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      aria-pressed={active}
                      className={`min-h-10 border px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[1.5px] transition-all duration-300 ${
                        active
                          ? "border-[#20231F] bg-[#20231F] text-[#F4F0E7]"
                          : "border-[#DED8CC] bg-transparent text-[#77756E] hover:border-[#A47B50] hover:text-[#20231F]"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-[minmax(190px,1fr)_190px] lg:w-[430px]">
              <label className="flex min-h-11 items-center gap-3 border-b border-[#DED8CC] px-2 transition-colors focus-within:border-[#A47B50]">
                <Search size={15} className="shrink-0 text-[#A47B50]" />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search products..."
                  aria-label="Search products"
                  className="min-w-0 flex-1 bg-transparent text-xs text-[#20231F] outline-none placeholder:text-[#999287]"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="text-[#77756E] transition-colors hover:text-[#20231F]"
                  >
                    <X size={14} />
                  </button>
                )}
              </label>

              <label className="flex min-h-11 items-center border-b border-[#DED8CC] px-2 focus-within:border-[#A47B50]">
                <span className="sr-only">Sort products</span>
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  className="w-full bg-transparent text-[9px] font-semibold uppercase tracking-[1.4px] text-[#77756E] outline-none"
                  aria-label="Sort products"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </label>
            </div>
          </div>

          <div className="flex items-center justify-between py-5">
            <p className="text-[9px] font-medium uppercase tracking-[2px] text-[#77756E]">
              Showing <span className="text-[#20231F]">{filteredProducts.length}</span>{" "}
              {filteredProducts.length === 1 ? "piece" : "pieces"}
            </p>
            <p className="text-[8px] uppercase tracking-[2px] text-[#A47B50]">
              ZEMA / The Edit
            </p>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">
              {filteredProducts.map((product) => {
                const stock = getTotalProductStock(product);

                return (
                  <article key={product.id} className="group min-w-0">
                    <div className="relative overflow-hidden bg-[#E7E0D5]">
                      <Link
                        href={`/shop/${product.id}`}
                        aria-label={`View ${product.name}`}
                        className="block"
                      >
                        <div className="relative aspect-[3/4]">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            unoptimized
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                          />
                        </div>
                      </Link>

                      <span className="absolute left-2.5 top-2.5 bg-[#F4F0E7] px-2.5 py-2 text-[7px] font-semibold uppercase tracking-[1.3px] text-[#77756E] sm:left-4 sm:top-4 sm:px-3 sm:text-[8px]">
                        {product.category}
                      </span>

                      <span className="absolute right-3 top-3 flex h-7 w-1 flex-col overflow-hidden sm:right-4 sm:top-4">
                        <span className="h-1/3 bg-[#078930]" />
                        <span className="h-1/3 bg-[#FCDD09]" />
                        <span className="h-1/3 bg-[#DA121A]" />
                      </span>

                      <button
                        type="button"
                        onClick={() => setQuickView(product)}
                        className="absolute bottom-0 left-0 hidden w-full translate-y-full items-center justify-between bg-[#20231F] px-5 py-4 text-[9px] font-semibold uppercase tracking-[1.8px] text-[#F4F0E7] transition-transform duration-300 group-hover:translate-y-0 focus:translate-y-0 sm:flex"
                      >
                        Quick View
                        <ArrowUpRight size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setQuickView(product)}
                        className="absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center bg-[#F4F0E7] text-[#20231F] shadow-sm sm:hidden"
                        aria-label={`Quick view ${product.name}`}
                      >
                        <ArrowUpRight size={16} />
                      </button>
                    </div>

                    <div className="pt-4 sm:pt-5">
                      <p className="text-[7px] font-semibold uppercase tracking-[1.8px] text-[#A47B50] sm:text-[8px]">
                        ZEMA / {product.id}
                      </p>

                      <div className="mt-2 flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                        <div className="min-w-0">
                          <Link href={`/shop/${product.id}`}>
                            <h2 className="font-serif text-base leading-snug text-[#20231F] transition-colors duration-300 hover:text-[#A47B50] sm:text-lg">
                              {product.name}
                            </h2>
                          </Link>
                          <p className="mt-1 text-[9px] text-[#77756E] sm:text-[10px]">
                            {product.category}
                          </p>
                        </div>

                        <p className="shrink-0 text-[10px] font-semibold text-[#20231F] sm:pt-1 sm:text-xs">
                          ETB {product.price.toLocaleString("en-US")}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#DED8CC] pt-3">
                        <p
                          className={`text-[8px] sm:text-[9px] ${
                            stock === 0
                              ? "text-[#A0473D]"
                              : stock <= 3
                                ? "text-[#A47B50]"
                                : "text-[#47744F]"
                          }`}
                        >
                          {stock === 0
                            ? "Out of stock"
                            : stock <= 3
                              ? `Only ${stock} available`
                              : "In stock"}
                        </p>

                        <Link
                          href={`/shop/${product.id}`}
                          className="inline-flex items-center gap-1 border-b border-[#A47B50] pb-1 text-[7px] font-semibold uppercase tracking-[1.2px] text-[#20231F] transition-colors hover:text-[#A47B50] sm:text-[8px]"
                        >
                          Details <ArrowUpRight size={11} />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="py-28 text-center">
              <p className="mb-4 text-[9px] font-semibold uppercase tracking-[2.5px] text-[#A47B50]">
                ZEMA / Search
              </p>
              <h2 className="font-serif text-3xl text-[#20231F]">
                No pieces found.
              </h2>
              <p className="mt-3 text-sm text-[#77756E]">
                Try another search or category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
                className="mt-7 inline-flex items-center gap-3 border-b border-[#A47B50] pb-2 text-[9px] font-semibold uppercase tracking-[1.7px] text-[#A47B50]"
              >
                Clear filters <ArrowRight size={13} />
              </button>
            </div>
          )}
        </div>
      </section>

      <div className="border-t border-[#DED8CC] px-5 py-6 text-center">
        <p className="text-[8px] uppercase tracking-[1.8px] text-[#999287]">
          ZEMA is a fictional demonstration store · Products and prices are examples
        </p>
      </div>

      <Footer />

      {/* Quick view modal */}
      {quickView && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#171915]/75 p-4 backdrop-blur-[3px] sm:p-6"
          onClick={() => setQuickView(null)}
          role="presentation"
        >
          <div
            className="relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-[#F4F0E7] sm:grid-cols-2"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-view-title"
          >
            <div className="relative min-h-[260px] bg-[#E7E0D5] sm:min-h-[440px]">
              <Image
                src={quickView.image}
                alt={quickView.name}
                fill
                unoptimized
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            </div>

            <div className="relative flex flex-col justify-center p-7 sm:p-9 md:p-11">
              <button
                type="button"
                onClick={() => setQuickView(null)}
                aria-label="Close quick view"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-[#DED8CC] text-[#20231F] transition-colors hover:bg-[#20231F] hover:text-[#F4F0E7]"
              >
                <X size={17} />
              </button>

              <p className="text-[8px] font-semibold uppercase tracking-[2.5px] text-[#A47B50]">
                ZEMA / {quickView.id}
              </p>

              <h2
                id="quick-view-title"
                className="mt-5 font-serif text-3xl leading-tight text-[#20231F] sm:text-4xl"
              >
                {quickView.name}
              </h2>

              <p className="mt-3 text-xs text-[#77756E]">
                {quickView.category}
              </p>

              <p className="mt-7 font-serif text-2xl text-[#A47B50]">
                ETB {quickView.price.toLocaleString("en-US")}
              </p>

              <Link
                href={`/shop/${quickView.id}`}
                onClick={() => setQuickView(null)}
                className="mt-9 flex min-h-12 items-center justify-between bg-[#20231F] px-5 text-[9px] font-semibold uppercase tracking-[1.7px] text-[#F4F0E7] transition-colors hover:bg-[#A47B50]"
              >
                View Full Product
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

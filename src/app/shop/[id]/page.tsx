"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppIcon from "@/components/layout/WhatsAppIcon";
import { products, getProductStock } from "../../../lib/products";
import { addToCart } from "../../../lib/cart";

const WHATSAPP_NUMBER = "251914726242";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const product = products.find((item) => item.id === params.id);

  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <main className="min-h-screen bg-[#F4F0E7]">
        <Navbar />
        <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#A47B50]">
            Product not found
          </p>
          <h1 className="mt-5 font-serif text-4xl text-[#272A25]">
            This piece is unavailable.
          </h1>
          <Link
            href="/shop"
            className="mt-8 border-b border-[#A47B50] pb-2 text-xs uppercase tracking-wider text-[#272A25]"
          >
            Return to Shop
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  const hasSizes = product.sizes.length > 0;

  const availableStock = hasSizes
    ? getProductStock(product, selectedSize || undefined)
    : product.stock;

  const totalStock = hasSizes
    ? product.sizes.reduce((total, size) => total + size.stock, 0)
    : product.stock;

  const handleAddToCart = () => {
    try {
      addToCart(product.id, quantity, selectedSize || undefined);
      setMessage(`${quantity} × ${product.name} added to your cart.`);
      setAdded(true);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to add this product."
      );
      setAdded(false);
    }
  };

  const whatsappMessage = [
    "Hello ZEMA! I am interested in this product.",
    "",
    `Product: ${product.name}`,
    `Price: ETB ${product.price.toLocaleString("en-US")}`,
    hasSizes ? `Size: ${selectedSize || "Not selected"}` : "Size: Free size",
    `Quantity: ${quantity}`,
    "",
    "Is this product available?",
  ].join("\n");

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <main className="min-h-screen bg-[#F4F0E7]">
      <Navbar />

      {/* Breadcrumb */}
      <div className="mx-auto max-w-[1500px] px-5 pt-7 md:px-12 md:pt-9">
        <div className="flex flex-wrap items-center gap-3 text-[9px] uppercase tracking-[0.15em] text-[#999287]">
          <Link href="/" className="hover:text-[#A47B50]">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#A47B50]">Shop</Link>
          <span>/</span>
          <span className="text-[#A47B50]">{product.name}</span>
        </div>
      </div>

      {/* Product details */}
      <section className="px-5 pb-24 pt-7 md:px-12 md:pb-32 md:pt-10">
        <div className="mx-auto grid max-w-[1500px] items-start gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 xl:gap-24">

          {/* Product image */}
          <div className="relative">
            <div className="absolute -inset-3 border border-[#DED8CC] md:-inset-4" aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden bg-[#E7E0D5]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                unoptimized
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.025]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#20231F]/15 via-transparent to-transparent" />
            </div>

            <div className="absolute left-4 top-4 bg-[#F4F0E7]/95 px-4 py-3 text-[8px] font-semibold uppercase tracking-[0.22em] text-[#77756E] md:left-6 md:top-6">
              ZEMA / {product.id}
            </div>
            <div className="absolute bottom-4 right-4 flex h-10 w-10 rotate-45 items-center justify-center border border-[#F4F0E7]/75 bg-[#20231F]/10 backdrop-blur-sm md:bottom-6 md:right-6">
              <span className="-rotate-45 font-serif text-sm italic text-[#F4F0E7]">Z</span>
            </div>
            <p className="mt-5 text-[8px] font-medium uppercase tracking-[2.5px] text-[#999287]">
              Contemporary Ethiopian Fashion <span className="mx-2 text-[#A47B50]">✳</span> ZEMA ዜማ
            </p>
          </div>

          {/* Product information */}
          <div className="flex flex-col py-2 md:py-5 lg:py-8">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#A47B50]" />
              <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#A47B50]">
                {product.category}
              </p>
            </div>

            <h1 className="mt-6 max-w-xl font-serif text-[clamp(2.6rem,5vw,4.8rem)] leading-[1.02] tracking-[-0.035em] text-[#20231F]">
              {product.name}
              <span className="text-[#A47B50]">.</span>
            </h1>

            <div className="mt-7 flex items-end justify-between gap-4 border-b border-[#DED8CC] pb-6">
              <p className="font-serif text-3xl text-[#A47B50]">
                ETB {product.price.toLocaleString("en-US")}
              </p>
              <p className="pb-1 text-[8px] uppercase tracking-[2px] text-[#999287]">
                ZEMA / THE EDIT
              </p>
            </div>

            <div className="mt-7 border-b border-[#DED8CC] pb-7">
              <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#A47B50]">
                About this piece
              </p>
              <p className="mt-4 max-w-lg text-sm leading-8 text-[#77756E]">
                {product.description}
              </p>
            </div>

            {/* Stock information */}
            <div className="mt-6 flex items-center justify-between gap-4 border-b border-[#DED8CC] pb-6">
              {totalStock > 0 ? (
                <p className="text-[10px] font-medium tracking-wide text-[#47744F]">
                  <span className="mr-2">●</span>
                  {totalStock <= 3
                    ? `Limited stock · ${totalStock} available in total`
                    : "In stock"}
                </p>
              ) : (
                <p className="text-[10px] font-medium tracking-wide text-[#A0473D]">
                  Currently out of stock
                </p>
              )}
              <span className="text-[8px] uppercase tracking-[1.8px] text-[#999287]">
                Ref. {product.id}
              </span>
            </div>

            {/* Size selection */}
            {hasSizes && (
              <div className="mt-8">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#272A25]">
                    Select Size
                  </p>
                  <p className="text-[9px] text-[#999287]">
                    Choose an available option
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  {product.sizes.map((size) => {
                    const soldOut = size.stock === 0;
                    const selected = selectedSize === size.label;

                    return (
                      <button
                        key={size.label}
                        type="button"
                        disabled={soldOut}
                        onClick={() => {
                          setSelectedSize(size.label);
                          setQuantity(1);
                          setMessage("");
                          setAdded(false);
                        }}
                        style={{
                          backgroundColor: selected ? "#272A25" : "transparent",
                          color: selected ? "#F4F0E7" : "#272A25",
                          borderColor: selected ? "#272A25" : "#DED8CC",
                        }}
                        className={`flex h-12 min-w-12 items-center justify-center border px-4 text-xs transition-colors ${
                          soldOut
                            ? "cursor-not-allowed opacity-30 line-through"
                            : "hover:border-[#A47B50]"
                        }`}
                      >
                        {size.label}
                      </button>
                    );
                  })}
                </div>

                {selectedSize && (
                  <p className="mt-3 text-[10px] text-[#77756E]">
                    {availableStock} available in size {selectedSize}
                  </p>
                )}

                {!selectedSize && (
                  <p className="mt-3 text-[10px] text-[#999287]">
                    Please choose a size before adding to cart.
                  </p>
                )}
              </div>
            )}

            {/* Free size */}
            {!hasSizes && (
              <div className="mt-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#272A25]">
                  Product Option
                </p>
                <p className="mt-3 text-sm text-[#77756E]">
                  Free size · No size selection required
                </p>
              </div>
            )}

            {/* Quantity */}
            <div className="mt-9">
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#272A25]">
                Quantity
              </p>

              <div className="flex h-12 w-fit items-center border border-[#DED8CC]">
                <button
                  type="button"
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  className="h-full w-12 text-lg text-[#272A25] hover:bg-[#E7E0D5] disabled:opacity-30"
                >
                  −
                </button>

                <span className="flex h-full w-12 items-center justify-center text-sm text-[#272A25]">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity((value) => Math.min(availableStock, value + 1))
                  }
                  disabled={availableStock === 0 || quantity >= availableStock}
                  aria-label="Increase quantity"
                  className="h-full w-12 text-lg text-[#272A25] hover:bg-[#E7E0D5] disabled:opacity-30"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to cart */}
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={availableStock === 0 || (hasSizes && !selectedSize)}
              style={{
                backgroundColor:
                  availableStock === 0 || (hasSizes && !selectedSize)
                    ? "#A5A095"
                    : "#272A25",
                color: "#F4F0E7",
              }}
              className="mt-9 flex min-h-[60px] items-center justify-center px-7 text-[9px] font-semibold uppercase tracking-[0.22em] transition-all duration-300 hover:bg-[#A47B50] hover:tracking-[0.26em] disabled:cursor-not-allowed"
            >
              <span style={{ color: "#F4F0E7" }}>
                {availableStock === 0
                  ? "Unavailable"
                  : "Add to Shopping Cart"}
              </span>
            </button>

            {message && (
              <p
                aria-live="polite"
                className={`mt-4 text-xs leading-6 ${
                  added ? "text-[#47744F]" : "text-[#A0473D]"
                }`}
              >
                {message}
              </p>
            )}

            {/* WhatsApp inquiry */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                backgroundColor: "#E7E0D5",
                color: "#272A25",
                borderColor: "#DED8CC",
              }}
              className="mt-3 flex min-h-[56px] items-center justify-center gap-3 border px-7 text-[9px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 hover:border-[#A47B50] hover:bg-[#DED8CC]"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#25D366]" />
              <span>Ask About This Product on WhatsApp</span>
            </a>

            <p className="mt-5 text-center text-[9px] leading-5 text-[#999287]">
              Demonstration product · Sample inventory and pricing.
              No real order or payment is processed.
            </p>

            <Link
              href="/shop"
              className="mt-9 self-center border-b border-[#A47B50] pb-2 text-[10px] uppercase tracking-[0.2em] text-[#77756E] hover:text-[#A47B50]"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

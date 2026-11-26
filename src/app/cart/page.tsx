
"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { products } from "@/lib/products";
import {
  getCartItems,
  updateCartQuantity,
  removeFromCart,
  type CartItem,
} from "@/lib/cart";

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const syncCart = () => {
      setCartItems(getCartItems());
    };

    syncCart();
    setReady(true);

    window.addEventListener("zema-cart-updated", syncCart);

    return () => {
      window.removeEventListener("zema-cart-updated", syncCart);
    };
  }, []);

  const cartProducts = useMemo(() => {
    return cartItems
      .map((item) => {
        const product = products.find(
          (product) => product.id === item.productId
        );

        if (!product) return null;

        return {
          ...item,
          product,
          lineTotal: product.price * item.quantity,
        };
      })
      .filter((item) => item !== null);
  }, [cartItems]);

  const subtotal = cartProducts.reduce(
    (total, item) => total + item.lineTotal,
    0
  );

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleQuantityChange = (
    item: CartItem,
    newQuantity: number
  ) => {
    try {
      const updated = updateCartQuantity(
        item.productId,
        item.size,
        newQuantity
      );

      setCartItems(updated);
      setMessage("");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Unable to update quantity."
      );
    }
  };

  const handleRemove = (item: CartItem) => {
    const updated = removeFromCart(item.productId, item.size);
    setCartItems(updated);
    setMessage("");
  };

  return (
    <main className="min-h-screen bg-[#F4F0E7]">
      <Navbar />

      {/* Heading */}
      <section className="relative isolate overflow-hidden border-b border-[#DED8CC] bg-[#F1E8D9] px-5 pb-12 pt-16 md:px-12 md:pb-16 md:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-36 h-[420px] w-[420px] rounded-full border border-[#A47B50]/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-20 h-[300px] w-[300px] rounded-full border border-[#A47B50]/10" />
        <div className="relative mx-auto max-w-[1400px]">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-9 bg-[#A47B50]" />
            <p className="text-[9px] font-semibold uppercase tracking-[3px] text-[#A47B50]">
              Your Selection
            </p>
          </div>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <h1 className="font-serif text-[clamp(3rem,7vw,6.8rem)] leading-[0.98] tracking-[-0.045em] text-[#20231F]">
              Shopping Cart<span className="italic text-[#A47B50]">.</span>
            </h1>

            <p className="text-xs uppercase tracking-[0.15em] text-[#77756E]">
              {totalQuantity} {totalQuantity === 1 ? "Item" : "Items"}
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 pt-10 md:px-12 md:pb-28 md:pt-14">
        <div className="mx-auto max-w-[1400px]">

          {!ready ? (
            <div className="py-24 text-center">
              <p className="font-serif text-2xl text-[#77756E]">
                Loading your selection...
              </p>
            </div>
          ) : cartProducts.length === 0 ? (
            /* Empty cart */
            <div className="border-y border-[#DED8CC] py-24 text-center">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#A47B50]">
                Nothing selected yet
              </p>

              <h2 className="mt-6 font-serif text-4xl text-[#272A25] md:text-5xl">
                Your cart is waiting.
              </h2>

              <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#77756E]">
                Explore the ZEMA collection and discover pieces
                that match your personal style.
              </p>

              <Link
                href="/shop"
                style={{
                  backgroundColor: "#272A25",
                  color: "#F4F0E7",
                }}
                className="mt-9 inline-flex min-h-14 items-center justify-center px-10 text-[10px] font-semibold uppercase tracking-[0.2em]"
              >
                <span style={{ color: "#F4F0E7" }}>
                  Explore Collection
                </span>
              </Link>
            </div>
          ) : (
            <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_370px] xl:gap-16">

              {/* Cart products */}
              <div>
                <div className="hidden grid-cols-[minmax(0,1fr)_120px_120px] border-b border-[#CFC6B8] pb-5 text-[8px] font-semibold uppercase tracking-[0.22em] text-[#999287] sm:grid">
                  <span>Product</span>
                  <span>Quantity</span>
                  <span className="text-right">Total</span>
                </div>

                <div className="divide-y divide-[#DED8CC]">
                  {cartProducts.map((item) => (
                    <article
                      key={`${item.productId}-${item.size ?? "free"}`}
                      className="grid gap-5 py-7 sm:grid-cols-[minmax(0,1fr)_120px_120px] sm:items-center"
                    >
                      {/* Product information */}
                      <div className="flex gap-5">
                        <Link
                          href={`/shop/${item.product.id}`}
                          className="relative h-32 w-24 shrink-0 overflow-hidden bg-[#E7E0D5] sm:h-36 sm:w-28"
                        >
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            unoptimized
                            sizes="112px"
                            className="object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                          />
                        </Link>

                        <div className="flex flex-col justify-center">
                          <p className="text-[9px] uppercase tracking-[0.2em] text-[#A47B50]">
                            ZEMA / {item.product.id}
                          </p>

                          <Link
                            href={`/shop/${item.product.id}`}
                            className="mt-2 font-serif text-xl text-[#272A25] hover:text-[#A47B50]"
                          >
                            {item.product.name}
                          </Link>

                          <p className="mt-2 text-xs text-[#77756E]">
                            {item.product.category}
                          </p>

                          <p className="mt-2 text-xs text-[#77756E]">
                            {item.size
                              ? `Size: ${item.size}`
                              : "Free size"}
                          </p>

                          <p className="mt-2 text-xs text-[#272A25] sm:hidden">
                            ETB {item.lineTotal.toLocaleString("en-US")}
                          </p>

                          <button
                            onClick={() => handleRemove(item)}
                            className="mt-3 self-start text-[9px] uppercase tracking-[0.15em] text-[#A0473D] hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>

                      {/* Quantity controls */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            handleQuantityChange(item, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="flex h-9 w-9 items-center justify-center border border-[#DED8CC] text-[#272A25] hover:bg-[#E7E0D5]"
                        >
                          −
                        </button>

                        <span className="w-7 text-center text-sm text-[#272A25]">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            handleQuantityChange(item, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="flex h-9 w-9 items-center justify-center border border-[#DED8CC] text-[#272A25] hover:bg-[#E7E0D5]"
                        >
                          +
                        </button>
                      </div>

                      {/* Line total */}
                      <p className="hidden text-right text-sm font-semibold text-[#272A25] sm:block">
                        ETB {item.lineTotal.toLocaleString("en-US")}
                      </p>
                    </article>
                  ))}
                </div>

                {message && (
                  <p className="mt-4 text-xs text-[#A0473D]" aria-live="polite">
                    {message}
                  </p>
                )}

                <Link
                  href="/shop"
                  className="mt-8 inline-flex border-b border-[#A47B50] pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#272A25] hover:text-[#A47B50]"
                >
                  ← Continue Shopping
                </Link>
              </div>

              {/* Order summary */}
              <aside className="relative overflow-hidden border border-[#DED8CC] bg-[#F1EADF] p-7 md:sticky md:top-36 md:p-9">
                <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-[#A47B50]/10" />
                <div className="relative">
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A47B50]">
                  Your Order
                </p>

                <h2 className="mt-4 font-serif text-3xl text-[#272A25]">
                  Order Summary
                </h2>

                <div className="mt-9 space-y-5 border-b border-[#D5CCBD] pb-7">
                  <div className="flex justify-between gap-3 text-sm text-[#77756E]">
                    <span>Items ({totalQuantity})</span>
                    <span>
                      ETB {subtotal.toLocaleString("en-US")}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3 text-sm text-[#77756E]">
                    <span>Delivery</span>
                    <span>Calculated later</span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 py-7">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#272A25]">
                    Subtotal
                  </span>

                  <span className="font-serif text-2xl text-[#A47B50]">
                    ETB {subtotal.toLocaleString("en-US")}
                  </span>
                </div>

                <Link
                  href="/checkout"
                  style={{
                    backgroundColor: "#272A25",
                    color: "#F4F0E7",
                  }}
                  className="flex min-h-14 items-center justify-center px-5 text-center text-[9px] font-semibold uppercase tracking-[0.2em] transition-all duration-300 hover:bg-[#A47B50] hover:tracking-[0.24em]"
                >
                  <span style={{ color: "#F4F0E7" }}>
                    Proceed to Checkout
                  </span>
                </Link>

                <p className="mt-5 text-center text-[9px] leading-5 text-[#999287]">
                  Demo checkout · No payment will be collected.
                  Final availability and delivery are subject to confirmation.
                </p>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}

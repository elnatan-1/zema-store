"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { products } from "@/lib/products";
import { getCartItems, type CartItem } from "@/lib/cart";

type CustomerDetails = {
  name: string;
  phone: string;
  address: string;
  notes: string;
};

const WHATSAPP_NUMBER = "251914726242";

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.02 3C8.86 3 3.04 8.81 3.04 15.97c0 2.29.6 4.52 1.75 6.49L3 29l6.7-1.75a13 13 0 0 0 6.31 1.62h.01C23.18 28.87 29 23.06 29 15.9A12.9 12.9 0 0 0 16.02 3Zm0 23.68h-.01a10.7 10.7 0 0 1-5.45-1.49l-.39-.23-3.98 1.04 1.06-3.88-.25-.4a10.67 10.67 0 0 1-1.64-5.75c0-5.9 4.8-10.7 10.7-10.7 2.86 0 5.55 1.12 7.57 3.14a10.64 10.64 0 0 1 3.13 7.58c0 5.9-4.8 10.69-10.74 10.69Zm5.87-8.01c-.32-.16-1.9-.94-2.2-1.05-.3-.1-.51-.16-.73.16-.22.32-.84 1.05-1.03 1.27-.19.22-.38.24-.7.08-.32-.16-1.35-.5-2.58-1.6-.95-.84-1.6-1.89-1.79-2.21-.19-.32-.02-.5.14-.66.15-.14.32-.38.48-.57.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.57-.08-.16-.73-1.75-1-2.4-.26-.62-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.68 0 1.59 1.16 3.12 1.32 3.34.16.21 2.28 3.48 5.53 4.88.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.14-.29-.22-.61-.38Z" />
    </svg>
  );
}

export default function CheckoutPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [customer, setCustomer] = useState<CustomerDetails>({
    name: "",
    phone: "",
    address: "",
    notes: "",
  });

  useEffect(() => {
    setCartItems(getCartItems());
    setReady(true);
  }, []);

  const orderItems = useMemo(() => {
    return cartItems.flatMap((item) => {
      const product = products.find((product) => product.id === item.productId);
      if (!product) return [];

      return [
        {
          ...item,
          product,
          lineTotal: product.price * item.quantity,
        },
      ];
    });
  }, [cartItems]);

  const subtotal = orderItems.reduce(
    (total, item) => total + item.lineTotal,
    0
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (orderItems.length === 0) return;

    const orderLines = orderItems.map((item, index) => {
      return [
        `${index + 1}. ${item.product.name}`,
        `   Price: ETB ${item.product.price.toLocaleString("en-US")}`,
        `   Size: ${item.size || "Free size"}`,
        `   Quantity: ${item.quantity}`,
        `   Item total: ETB ${item.lineTotal.toLocaleString("en-US")}`,
      ].join("\n");
    });

    const whatsappMessage = [
      "Hello ZEMA! I would like to place an order.",
      "",
      "CUSTOMER DETAILS",
      `Name: ${customer.name.trim()}`,
      `Phone: ${customer.phone.trim()}`,
      `Delivery address: ${customer.address.trim()}`,
      "",
      "ORDER DETAILS",
      ...orderLines,
      "",
      `SUBTOTAL: ETB ${subtotal.toLocaleString("en-US")}`,
      "Delivery fee: To be confirmed",
      "",
      customer.notes.trim()
        ? `Additional notes: ${customer.notes.trim()}`
        : "Additional notes: None",
      "",
      "Please confirm product availability and delivery details. Thank you!",
      "",
      "Note: This message is an order inquiry. The order is not confirmed until ZEMA responds.",
    ].join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  if (!ready) {
    return (
      <main className="min-h-screen bg-[#F4F0E7]">
        <Navbar />
        <div className="flex min-h-[60vh] items-center justify-center">
          <p className="font-serif text-xl text-[#A47B50]">
            Preparing checkout...
          </p>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F4F0E7]">
      <Navbar />

      <section className="relative overflow-hidden px-5 pb-12 pt-20 md:px-10 md:pt-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 top-8 h-64 w-64 rounded-full border border-[#A47B50]/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 top-16 h-48 w-48 rounded-full border border-[#A47B50]/10"
        />
        <div className="relative mx-auto max-w-[1300px]">
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A47B50]">
            Almost Yours
          </p>

          <h1 className="font-serif text-6xl text-[#272A25] md:text-8xl">
            Checkout<span className="italic text-[#A47B50]">.</span>
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-7 text-[#77756E]">
            Just a few details to help us understand your order and delivery
            preferences.
          </p>

          <div className="mt-9 flex max-w-[390px] items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#A47B50] text-[10px] font-semibold text-white">
                1
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#272A25]">
                Your details
              </span>
            </div>
            <span className="h-px flex-1 bg-[#D8CFC1]" />
            <div className="flex items-center gap-2 text-[#999287]">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D8CFC1] text-[10px]">
                2
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.14em]">
                Confirm on WhatsApp
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 md:px-10">
        <div className="mx-auto grid max-w-[1300px] items-start gap-8 lg:grid-cols-[minmax(0,1fr)_410px] lg:gap-12">
          {orderItems.length === 0 ? (
            <div className="border border-[#DED8CC] bg-[#F8F5EF] px-7 py-16 text-center md:px-10">
              <span className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#D8CFC1] font-serif text-2xl text-[#A47B50]">
                Z
              </span>
              <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#A47B50]">
                Your next favourite piece awaits
              </p>
              <h2 className="mt-4 font-serif text-3xl text-[#272A25]">
                Your cart is empty.
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#77756E]">
                Add something you love to your selection before proceeding.
              </p>
              <Link
                href="/shop"
                className="mt-8 inline-flex border-b border-[#A47B50] pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#272A25] transition-colors hover:text-[#A47B50]"
              >
                Explore the Collection
              </Link>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="border border-[#E2DCCE] bg-[#F8F5EF] p-6 md:p-10"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#E2DCCE] pb-7">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A47B50]">
                    Delivery Information
                  </p>
                  <h2 className="mt-4 font-serif text-3xl text-[#272A25] md:text-4xl">
                    Where should we reach you?
                  </h2>
                  <p className="mt-3 max-w-md text-xs leading-6 text-[#898479]">
                    Share your contact and delivery details. ZEMA will confirm
                    availability and delivery with you.
                  </p>
                </div>
                <span className="hidden h-11 w-11 shrink-0 items-center justify-center border border-[#D8CFC1] font-serif text-xl text-[#A47B50] sm:flex">
                  Z
                </span>
              </div>

              <div className="mt-8 space-y-7">
                <div>
                  <label
                    htmlFor="customer-name"
                    className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.15em] text-[#77756E]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="customer-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={customer.name}
                    onChange={(event) =>
                      setCustomer({ ...customer, name: event.target.value })
                    }
                    placeholder="Enter your full name"
                    className="min-h-12 w-full border-b border-[#D8CFC1] bg-transparent px-1 text-sm text-[#272A25] outline-none transition-colors placeholder:text-[#AAA397] focus:border-[#A47B50]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="customer-phone"
                    className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.15em] text-[#77756E]"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="customer-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={customer.phone}
                    onChange={(event) =>
                      setCustomer({ ...customer, phone: event.target.value })
                    }
                    placeholder="+251 9XX XXX XXX"
                    className="min-h-12 w-full border-b border-[#D8CFC1] bg-transparent px-1 text-sm text-[#272A25] outline-none transition-colors placeholder:text-[#AAA397] focus:border-[#A47B50]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="customer-address"
                    className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.15em] text-[#77756E]"
                  >
                    Delivery Address *
                  </label>
                  <textarea
                    id="customer-address"
                    name="address"
                    autoComplete="street-address"
                    required
                    rows={3}
                    value={customer.address}
                    onChange={(event) =>
                      setCustomer({ ...customer, address: event.target.value })
                    }
                    placeholder="Enter your city, area, street or delivery location"
                    className="w-full resize-y border-b border-[#D8CFC1] bg-transparent px-1 py-3 text-sm text-[#272A25] outline-none transition-colors placeholder:text-[#AAA397] focus:border-[#A47B50]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="customer-notes"
                    className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.15em] text-[#77756E]"
                  >
                    Additional Notes <span className="font-normal normal-case tracking-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="customer-notes"
                    name="notes"
                    rows={3}
                    value={customer.notes}
                    onChange={(event) =>
                      setCustomer({ ...customer, notes: event.target.value })
                    }
                    placeholder="Any special instructions?"
                    className="w-full resize-y border-b border-[#D8CFC1] bg-transparent px-1 py-3 text-sm text-[#272A25] outline-none transition-colors placeholder:text-[#AAA397] focus:border-[#A47B50]"
                  />
                </div>
              </div>

              <div className="mt-10 border-t border-[#E2DCCE] pt-7">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#D8CFC1] text-[10px] text-[#A47B50]">
                    i
                  </span>
                  <p className="text-xs leading-6 text-[#77756E]">
                    Your order details will open in WhatsApp. Review the message
                    and press Send to contact ZEMA. Product availability and
                    delivery fees must be confirmed by the seller.
                  </p>
                </div>

                <button
                  type="submit"
                  className="mt-7 flex min-h-14 w-full items-center justify-center gap-3 bg-[#25D366] px-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition-all hover:bg-[#20BA5A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A47B50]"
                >
                  <WhatsAppIcon className="h-6 w-6" />
                  <span>Send Order on WhatsApp</span>
                </button>

                <p className="mt-4 text-center text-[9px] leading-5 text-[#999287]">
                  Demonstration store · No online payment is collected.
                </p>
              </div>
            </form>
          )}

          <aside className="relative overflow-hidden border border-[#DED6C8] bg-[#EAE4D9] p-6 md:p-9 lg:sticky lg:top-28">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full border border-[#A47B50]/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-7 -top-7 h-28 w-28 rounded-full border border-[#A47B50]/15"
            />

            <div className="relative">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A47B50]">
                Your Selection
              </p>
              <h2 className="mt-4 font-serif text-3xl text-[#272A25]">
                Order Summary
              </h2>
              <p className="mt-2 text-xs text-[#898479]">
                {orderItems.length} {orderItems.length === 1 ? "item" : "items"} in your selection
              </p>

              {orderItems.length > 0 ? (
                <>
                  <div className="mt-8 divide-y divide-[#D5CCBD]">
                    {orderItems.map((item) => (
                      <div
                        key={`${item.productId}-${item.size ?? "free"}`}
                        className="flex justify-between gap-4 py-5 first:pt-0"
                      >
                        <div className="min-w-0">
                          <p className="font-serif text-lg leading-snug text-[#272A25]">
                            {item.product.name}
                          </p>
                          <p className="mt-2 text-xs text-[#77756E]">
                            {item.size ? `Size ${item.size}` : "Free size"} · Qty{" "}
                            {item.quantity}
                          </p>
                          <p className="mt-1 text-[10px] text-[#999287]">
                            ETB {item.product.price.toLocaleString("en-US")} each
                          </p>
                        </div>
                        <p className="shrink-0 pt-1 text-xs font-medium tabular-nums text-[#272A25]">
                          ETB {item.lineTotal.toLocaleString("en-US")}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 space-y-4 border-t border-[#D5CCBD] pt-6">
                    <div className="flex justify-between text-sm text-[#77756E]">
                      <span>Subtotal</span>
                      <span className="tabular-nums">
                        ETB {subtotal.toLocaleString("en-US")}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm text-[#77756E]">
                      <span>Delivery</span>
                      <span>To be confirmed</span>
                    </div>
                  </div>

                  <div className="mt-6 flex items-end justify-between gap-3 border-t border-[#D5CCBD] pt-6">
                    <span className="max-w-[115px] text-[9px] font-semibold uppercase leading-5 tracking-[0.15em] text-[#272A25]">
                      Total before delivery
                    </span>
                    <span className="font-serif text-2xl text-[#A47B50] md:text-3xl">
                      ETB {subtotal.toLocaleString("en-US")}
                    </span>
                  </div>
                </>
              ) : (
                <p className="mt-8 border-t border-[#D5CCBD] pt-6 text-sm leading-6 text-[#77756E]">
                  Your selected products will appear here once you add them to
                  your cart.
                </p>
              )}

              <Link
                href="/cart"
                className="mt-8 inline-flex border-b border-[#A47B50] pb-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#77756E] transition-colors hover:text-[#272A25]"
              >
                ← Edit Shopping Cart
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  );
}

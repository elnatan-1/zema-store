"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Menu,
  X,
  Search,
  ShoppingBag,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { getCartItems } from "@/lib/cart";
import { products } from "@/lib/products";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function Navbar() {
  const { language, toggleLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const updateCartCount = () => {
      const items = getCartItems();
      const total = items.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(total);
    };

    updateCartCount();
    window.addEventListener("zema-cart-updated", updateCartCount);

    return () => {
      window.removeEventListener("zema-cart-updated", updateCartCount);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];

    return products
      .filter((product) => {
        const searchableText = [
          product.name,
          product.category,
          product.description,
        ]
          .join(" ")
          .toLowerCase();

        return searchableText.includes(query);
      })
      .slice(0, 6);
  }, [searchQuery]);

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery("");
  };

  const navLinkClass =
    "group relative py-3 text-[10px] font-semibold uppercase tracking-[2px] text-[#292A25] transition-colors duration-300 hover:text-[#A47B50] after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#A47B50] after:transition-transform after:duration-300 hover:after:scale-x-100";

  return (
    <header className={`sticky top-0 z-[100] bg-[#F4F0E7] transition-shadow duration-300 ${isScrolled ? "shadow-[0_8px_24px_rgba(32,35,31,0.10)]" : "shadow-none"}`}>
      {/* Slim brand announcement */}
      <div className="flex h-9 items-center justify-center bg-[#20231F] px-4 text-center">
        <p className="text-[9px] font-semibold uppercase tracking-[2.3px] text-[#F4F0E7] sm:text-[10px] sm:tracking-[3px]">
          ZEMA <span className="mx-2 text-[#B18A5C]">✳</span> Contemporary Ethiopian Fashion
        </p>
      </div>

      {/* Main navigation */}
      <div className="relative mx-auto flex h-[82px] max-w-[1600px] items-center justify-between px-5 md:h-[100px] md:px-12">
        {/* Mobile menu */}
        <button
          type="button"
          onClick={() => {
            setMenuOpen((open) => !open);
            closeSearch();
          }}
          className="z-10 flex h-10 w-10 items-center justify-center text-[#20231F] transition-colors hover:text-[#A47B50] md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} strokeWidth={1.5} /> : <Menu size={23} strokeWidth={1.5} />}
        </button>

        {/* Desktop links */}
        <nav className="hidden items-center gap-9 md:flex lg:gap-11">
          <Link href="/shop" className={navLinkClass}>
            {t("shop")}
          </Link>
          <Link href="/shop?category=new" className={navLinkClass}>
            {t("newArrivals")}
          </Link>
        </nav>

        {/* Full ZEMA ዜማ luxury wordmark */}
        <Link
          href="/"
          className="absolute left-1/2 flex -translate-x-1/2 items-center justify-center transition-opacity duration-300 hover:opacity-80"
          aria-label="ZEMA ዜማ home"
        >
          <Image
            src="/images/zema-logo.png"
            alt="ZEMA ዜማ"
            width={190}
            height={95}
            priority
            className="h-[68px] w-[136px] object-contain sm:h-[82px] sm:w-[164px] md:h-[92px] md:w-[184px]"
          />
        </Link>

        {/* Right actions */}
        <div className="ml-auto flex items-center gap-3.5 sm:gap-5">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((open) => !open);
              setMenuOpen(false);
            }}
            aria-label={searchOpen ? "Close product search" : "Search products"}
            aria-expanded={searchOpen}
            aria-controls="zema-search-panel"
            className="flex h-10 w-8 items-center justify-center text-[#20231F] transition-colors hover:text-[#A47B50]"
          >
            {searchOpen ? <X size={20} strokeWidth={1.5} /> : <Search size={20} strokeWidth={1.5} />}
          </button>

          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={
              language === "en"
                ? "Switch language to Amharic"
                : "Switch language to English"
            }
            title={language === "en" ? "Switch to Amharic" : "Switch to English"}
            className="flex items-center gap-1 border-b border-transparent py-2 text-[10px] font-semibold tracking-wide text-[#20231F] transition-colors hover:border-[#A47B50] hover:text-[#A47B50] sm:text-[11px]"
          >
            {language === "en" ? "አማ" : "EN"}
            <ChevronDown size={12} />
          </button>

          <Link
            href="/cart"
            aria-label={`Shopping bag, ${cartCount} items`}
            className="group relative flex h-10 w-8 items-center justify-center text-[#20231F] transition-colors hover:text-[#A47B50]"
          >
            <ShoppingBag size={21} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span
                className="absolute right-0 top-0 flex h-[17px] min-w-[17px] -translate-y-0.5 translate-x-1/3 items-center justify-center rounded-full bg-[#A47B50] px-1 text-[9px] font-semibold leading-none text-white"
                aria-label={`${cartCount} items in cart`}
              >
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Search panel */}
      {searchOpen && (
        <div
          id="zema-search-panel"
          className="absolute left-0 top-full w-full border-t border-[#DED8CC] bg-[#F8F5EF] shadow-xl"
        >
          <div className="mx-auto max-w-[1000px] px-5 py-7 md:px-10 md:py-9">
            <label
              htmlFor="zema-product-search"
              className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A47B50]"
            >
              {t("searchCollection")}
            </label>

            <div className="flex items-center gap-3 border-b border-[#CFC6B8] pb-3">
              <Search size={20} strokeWidth={1.5} className="shrink-0 text-[#A47B50]" />
              <input
                ref={searchInputRef}
                id="zema-product-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={
                  language === "en"
                    ? "Search products, categories..."
                    : "ምርቶችን ወይም ምድቦችን ፈልግ..."
                }
                className="min-h-10 w-full bg-transparent text-sm text-[#272A25] outline-none placeholder:text-[#AAA397]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="shrink-0 text-[10px] uppercase tracking-wider text-[#77756E] transition-colors hover:text-[#A47B50]"
                >
                  {language === "en" ? "Clear" : "አጽዳ"}
                </button>
              )}
            </div>

            {searchQuery.trim() === "" ? (
              <p className="mt-5 text-xs leading-6 text-[#999287]">
                {language === "en"
                  ? "Search by product name, category, or description."
                  : "በምርት ስም፣ ምድብ ወይም መግለጫ ይፈልጉ።"}
              </p>
            ) : searchResults.length > 0 ? (
              <div className="mt-5">
                <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#999287]">
                  {searchResults.length}{" "}
                  {language === "en" ? "matching products" : "ተዛማጅ ምርቶች"}
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {searchResults.map((product) => (
                    <Link
                      key={product.id}
                      href={`/shop/${product.id}`}
                      onClick={closeSearch}
                      className="group flex items-center justify-between gap-4 border border-[#E5DED2] px-4 py-4 transition-all duration-300 hover:border-[#A47B50] hover:bg-[#F4F0E7]"
                    >
                      <div>
                        <p className="font-serif text-base text-[#272A25] transition-colors group-hover:text-[#A47B50]">
                          {product.name}
                        </p>
                        <p className="mt-1 text-[9px] uppercase tracking-[0.15em] text-[#999287]">
                          {product.category}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs text-[#A47B50]">
                        ETB {product.price.toLocaleString("en-US")}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div className="py-8 text-center">
                <p className="font-serif text-xl text-[#272A25]">
                  {language === "en" ? "No pieces found." : "ምንም ምርት አልተገኘም።"}
                </p>
                <p className="mt-2 text-xs text-[#999287]">
                  {language === "en"
                    ? "Try another product name or category."
                    : "ሌላ የምርት ስም ወይም ምድብ ይሞክሩ።"}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile navigation */}
      <div
        className={`absolute left-0 top-full w-full overflow-hidden border-t border-[#DED8CC] bg-[#F4F0E7] shadow-lg transition-all duration-300 md:hidden ${
          menuOpen ? "visible max-h-96 opacity-100" : "invisible max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col px-6 py-5">
          {[
            { href: "/shop", label: t("shop") },
            { href: "/shop?category=new", label: t("newArrivals") },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="group flex items-center justify-between border-b border-[#DED8CC] py-5 text-xs font-semibold uppercase tracking-[2px] text-[#20231F] transition-colors hover:text-[#A47B50]"
            >
              {item.label}
              <ArrowUpRight
                size={15}
                strokeWidth={1.4}
                className="text-[#A47B50] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          ))}

          <Link
            href="/cart"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-between border-b border-[#DED8CC] py-5 text-xs font-semibold uppercase tracking-[2px] text-[#20231F]"
          >
            {t("shoppingBag")}
            <span className="text-[#A47B50]">{cartCount}</span>
          </Link>

          <div className="mt-6 flex items-center justify-between">
            <span className="text-[9px] uppercase tracking-[1.8px] text-[#77756E]">
              {t("contemporaryFashion")}
            </span>
            <span className="font-serif text-xl tracking-wider text-[#A47B50]">ዜማ</span>
          </div>
        </nav>
      </div>
    </header>
  );
}

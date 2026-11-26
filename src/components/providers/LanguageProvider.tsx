"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type Language = "en" | "am";

const translations = {
  en: {
    shop: "Shop",
    newArrivals: "New Arrivals",
    ourStory: "Our Story",
    searchProducts: "Search products",
    searchCollection: "Search the collection",
    shoppingBag: "Shopping Bag",
    contemporaryFashion: "Contemporary Ethiopian Fashion",
    home: "Home",
    addToCart: "Add to Shopping Cart",
    unavailable: "Unavailable",
    continueShopping: "Continue Shopping",
    checkout: "Checkout",
    fullName: "Full Name",
    phoneNumber: "Phone Number",
    deliveryAddress: "Delivery Address",
    additionalNotes: "Additional Notes",
    sendOrderWhatsApp: "Send Order on WhatsApp",
    orderSummary: "Order Summary",
    exploreCollection: "Explore the Collection",
  },
  am: {
    shop: "ሱቅ",
    newArrivals: "አዳዲስ ምርቶች",
    ourStory: "ስለ እኛ",
    searchProducts: "ምርቶችን ፈልግ",
    searchCollection: "ምርቶችን ፈልግ",
    shoppingBag: "የግዢ ቦርሳ",
    contemporaryFashion: "ዘመናዊ የኢትዮጵያ ፋሽን",
    home: "መነሻ",
    addToCart: "ወደ ግዢ ቦርሳ ጨምር",
    unavailable: "አሁን የለም",
    continueShopping: "ግዢህን ቀጥል",
    checkout: "ክፍያ",
    fullName: "ሙሉ ስም",
    phoneNumber: "ስልክ ቁጥር",
    deliveryAddress: "የመላኪያ አድራሻ",
    additionalNotes: "ተጨማሪ ማስታወሻ",
    sendOrderWhatsApp: "ትዕዛዝን በዋትስአፕ ላክ",
    orderSummary: "የትዕዛዝ ማጠቃለያ",
    exploreCollection: "ምርቶቹን ይመልከቱ",
  },
} as const;

export type TranslationKey = keyof typeof translations.en;

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

const LANGUAGE_STORAGE_KEY = "zema-language";

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [language, setLanguageState] = useState<Language>("en");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);

    if (savedLanguage === "en" || savedLanguage === "am") {
      setLanguageState(savedLanguage);
    }

    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;

    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language, ready]);

  const setLanguage = useCallback((nextLanguage: Language) => {
    setLanguageState(nextLanguage);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((current) => (current === "en" ? "am" : "en"));
  }, []);

  const t = useCallback(
    (key: TranslationKey) => translations[language][key],
    [language]
  );

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t,
    }),
    [language, setLanguage, toggleLanguage, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider.");
  }

  return context;
}

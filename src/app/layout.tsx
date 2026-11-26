import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import ConditionalWhatsAppButton from "@/components/layout/ConditionalWhatsAppButton";
import { LanguageProvider } from "@/components/providers/LanguageProvider";

export const metadata: Metadata = {
  title: "ZEMA | Ethiopian Fashion & Lifestyle",
  description:
    "Discover contemporary Ethiopian fashion, clothing and accessories at ZEMA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          {children}
          <Suspense fallback={null}>
            <ConditionalWhatsAppButton />
          </Suspense>
        </LanguageProvider>
      </body>
    </html>
  );
}

"use client";

import { usePathname } from "next/navigation";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

export default function ConditionalWhatsAppButton() {
  const pathname = usePathname();

  // Keep the floating WhatsApp button off the homepage only.
  if (pathname === "/") return null;

  return <WhatsAppButton />;
}


import { Suspense } from "react";

export default function ProductLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F4F0E7]">
          <p className="font-serif text-xl text-[#A47B50]">
            Loading ZEMA collection...
          </p>
        </div>
      }
    >
      {children}
    </Suspense>
  );
}

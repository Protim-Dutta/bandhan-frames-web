"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";

export function StickyOrderCta() {
  const pathname = usePathname();

  if (pathname.startsWith("/order") || pathname.startsWith("/collection")) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-cream bg-offwhite/95 px-4 py-3 backdrop-blur-sm md:hidden">
      <Link
        href="/order"
        className="flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-medium text-offwhite shadow-md transition-colors hover:bg-terracotta-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
      >
        <span>Start order</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}

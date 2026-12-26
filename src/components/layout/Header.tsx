"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-cream bg-offwhite/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta rounded-md"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src={siteConfig.logo}
            alt={`${siteConfig.brandName} logo`}
            width={42}
            height={42}
            className="h-10 w-10 rounded-full object-cover shadow-sm"
            priority
          />
          <div className="leading-tight">
            <span className="font-editorial block text-xl font-semibold tracking-tight text-dark-brown">
              {siteConfig.brandName}
            </span>
            <span className="block text-[11px] uppercase tracking-[0.16em] text-muted-brown">
              Keepsake Magazines
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-5 md:flex">
          {siteConfig.navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors hover:text-terracotta focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta rounded ${
                  isActive
                    ? "font-semibold text-terracotta"
                    : "text-dark-brown/85"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/order"
            className="rounded-full bg-terracotta px-4 py-2 text-sm font-medium text-offwhite shadow-sm transition-colors hover:bg-terracotta-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
          >
            Create magazine
          </Link>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream bg-offwhite text-dark-brown transition-colors hover:bg-cream/60 focus-visible:outline-2 focus-visible:outline-terracotta md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-cream bg-offwhite px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {siteConfig.navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 text-base transition-colors ${
                      isActive
                        ? "bg-cream/70 font-semibold text-terracotta"
                        : "text-dark-brown hover:bg-cream/40"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2">
              <Link
                href="/order"
                onClick={() => setMenuOpen(false)}
                className="block w-full rounded-full bg-terracotta px-4 py-3 text-center text-sm font-medium text-offwhite shadow-sm"
              >
                Create your magazine
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

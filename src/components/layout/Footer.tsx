import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import { siteConfig } from "@/data/site";

function InstagramIcon() {
  return (
    <svg
      className="h-4 w-4 text-terracotta"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      className="h-4 w-4 text-terracotta"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-cream bg-cream/40 pb-24 pt-12 md:pb-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src={siteConfig.logo}
                alt={`${siteConfig.brandName} logo`}
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover"
              />
              <div>
                <p className="font-editorial text-xl font-semibold text-dark-brown">
                  {siteConfig.brandName}
                </p>
                <p className="text-xs text-muted-brown">{siteConfig.productLine}</p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-brown">
              {siteConfig.tagline}. Crafted to order and confirmed personally on WhatsApp.
            </p>
          </div>

          <div>
            <h2 className="font-editorial text-lg font-semibold text-dark-brown">
              Explore
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-brown transition-colors hover:text-terracotta"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/order"
                  className="font-medium text-terracotta hover:underline"
                >
                  Start order builder
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-editorial text-lg font-semibold text-dark-brown">
              Connect
            </h2>
            <ul className="mt-3 space-y-3 text-sm text-muted-brown">
              <li>
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-terracotta"
                >
                  <InstagramIcon />
                  <span>Instagram: {siteConfig.contact.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-terracotta"
                >
                  <FacebookIcon />
                  <span>Facebook: {siteConfig.contact.facebookName}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-terracotta"
                >
                  <Mail className="h-4 w-4 text-terracotta" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-cream pt-6 text-xs text-muted-brown flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.</p>
          <p>Made in India · Customised Keepsake Magazines</p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Plus, Check, X } from "lucide-react";
import {
  loveAnniversaryMeta,
  type CollectionPage,
} from "@/data/loveAnniversaryPages";

interface PagePreviewModalProps {
  pages: CollectionPage[];
  activeIndex: number;
  isSelected: (pageNumber: number) => boolean;
  canAddMore: boolean;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  onTogglePage: (page: CollectionPage) => void;
}

export function PagePreviewModal({
  pages,
  activeIndex,
  isSelected,
  canAddMore,
  onClose,
  onNavigate,
  onTogglePage,
}: PagePreviewModalProps) {
  const touchStartX = useRef<number | null>(null);
  const page = pages[activeIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && activeIndex > 0) {
        onNavigate(activeIndex - 1);
      }
      if (e.key === "ArrowRight" && activeIndex < pages.length - 1) {
        onNavigate(activeIndex + 1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, pages.length, onClose, onNavigate]);

  if (!page) return null;

  const selected = isSelected(page.pageNumber);
  const disableAdd = !selected && page.type === "inner" && !canAddMore;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Preview ${page.label}`}
      className="fixed inset-0 z-50 flex flex-col bg-dark-brown/90 p-3 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="mx-auto flex w-full max-w-2xl items-center justify-between text-offwhite"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-soft-blush">
            Page {page.pageNumber} of {pages.length}
          </p>
          <p className="font-editorial text-xl font-semibold">{page.label}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-offwhite/15 text-offwhite transition-colors hover:bg-offwhite/25"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Main Preview Image with Swipe & Arrows */}
      <div
        className="relative mx-auto my-4 flex w-full max-w-2xl flex-1 items-center justify-center"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const diff = endX - touchStartX.current;
          if (diff > 45 && activeIndex > 0) {
            onNavigate(activeIndex - 1);
          } else if (diff < -45 && activeIndex < pages.length - 1) {
            onNavigate(activeIndex + 1);
          }
          touchStartX.current = null;
        }}
      >
        <button
          type="button"
          onClick={() => onNavigate(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Previous page"
          className="absolute left-1 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-offwhite/90 text-dark-brown shadow-md transition-opacity disabled:opacity-30 sm:left-2"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="relative aspect-[3/4] max-h-[68vh] w-full max-w-md overflow-hidden rounded-2xl border border-cream/30 bg-offwhite shadow-2xl">
          {loveAnniversaryMeta.hasGeneratedImages ? (
            <Image
              src={page.previewSrc}
              alt={`${page.label} (Page ${page.pageNumber})`}
              fill
              className="object-contain"
            />
          ) : (
            <div className="flex h-full flex-col justify-between bg-gradient-to-br from-offwhite to-soft-blush/35 p-8 text-center">
              <span className="text-xs uppercase tracking-[0.2em] text-terracotta">
                Love &amp; Anniversary · Page {page.pageNumber}
              </span>
              <div className="my-auto space-y-3">
                <p className="font-editorial text-3xl font-semibold text-dark-brown">
                  {page.label}
                </p>
                <p className="text-xs text-muted-brown">
                  Preview image will appear here once{" "}
                  <code>npm run prepare-pages</code> is run on{" "}
                  <code>/source/love-anniversary.pdf</code>.
                </p>
              </div>
              <div className="flex justify-center gap-2">
                {page.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-cream/70 px-3 py-1 text-[11px] text-dark-brown"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => onNavigate(activeIndex + 1)}
          disabled={activeIndex === pages.length - 1}
          aria-label="Next page"
          className="absolute right-1 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-offwhite/90 text-dark-brown shadow-md transition-opacity disabled:opacity-30 sm:right-2"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Bottom Action */}
      <div
        className="mx-auto flex w-full max-w-md items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          disabled={disableAdd}
          onClick={() => onTogglePage(page)}
          className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium shadow-lg transition-colors ${
            selected
              ? "bg-cream text-dark-brown hover:bg-soft-blush"
              : "bg-terracotta text-offwhite hover:bg-terracotta-dark disabled:opacity-50"
          }`}
        >
          {selected ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Added to my magazine (tap to remove)</span>
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>
                {disableAdd
                  ? "Maximum 28 inner sides reached"
                  : "Add to my magazine"}
              </span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

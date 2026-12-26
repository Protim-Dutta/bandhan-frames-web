import type { Metadata } from "next";
import { Suspense } from "react";
import { LoveAnniversaryCollection } from "@/components/collection/LoveAnniversaryCollection";

export const metadata: Metadata = {
  title: "Love & Anniversary Collection",
  description:
    "Browse every page of our Love & Anniversary keepsake magazine collection, choose and reorder your pages, and continue on WhatsApp.",
};

export default function LoveAnniversaryCollectionPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-12 text-center text-sm text-muted-brown">
          Loading Love &amp; Anniversary collection...
        </div>
      }
    >
      <LoveAnniversaryCollection />
    </Suspense>
  );
}

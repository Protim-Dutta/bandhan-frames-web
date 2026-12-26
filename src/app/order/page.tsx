import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderBuilder } from "@/components/order/OrderBuilder";

export const metadata: Metadata = {
  title: "Order Builder",
  description:
    "Customise your keepsake magazine: pick an occasion, template or custom design, inner sides, and continue on WhatsApp.",
};

export default function OrderPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-12 text-center text-sm text-muted-brown">
          Loading order builder...
        </div>
      }
    >
      <OrderBuilder />
    </Suspense>
  );
}

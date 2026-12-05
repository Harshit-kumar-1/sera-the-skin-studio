import type { Metadata } from "next";
import { CartPageContent } from "@/components/cart-page-content";

export const metadata: Metadata = {
  title: "Your selected treatments | Séra Skin Studio",
  description:
    "Review selected treatments and continue to the appointment request form.",
};

export default function CartPage() {
  return <CartPageContent />;
}

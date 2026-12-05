import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import type { ReactNode } from "react";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SiteActionsProvider } from "@/components/site-actions-provider";
import { CartProvider } from "@/components/cart-provider";
import { SiteShell } from "@/components/site-shell";
import { SiteMotion } from "@/components/site-motion";

const editorialFont = Cormorant_Garamond({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const interfaceFont = DM_Sans({
  variable: "--font-interface",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Séra Skin Studio — Beauty, with intention",
  description:
    "Thoughtful skin rituals and personal care, shaped around the way you want to feel.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${editorialFont.variable} ${interfaceFont.variable}`}>
      <body>
        <SiteActionsProvider>
          <CartProvider>
            <SiteMotion>
              <SiteShell>{children}</SiteShell>
            </SiteMotion>
          </CartProvider>
        </SiteActionsProvider>
      </body>
    </html>
  );
}

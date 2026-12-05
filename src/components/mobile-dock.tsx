"use client";

import { Home, Search, ShoppingBag, Sparkles, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/cart-provider";
import { useSiteActions } from "@/components/site-actions-provider";

export function MobileDock() {
  const { openSearch } = useSiteActions();
  const { serviceIds } = useCart();
  const pathname = usePathname();

  return (
    <nav aria-label="Mobile navigation" className="mobile-dock">
      <Link
        aria-current={pathname === "/" ? "page" : undefined}
        className={`dock-link${pathname === "/" ? " is-active" : ""}`}
        href="/#home"
      >
        <Home aria-hidden="true" size={20} strokeWidth={1.7} />
        <span>Home</span>
      </Link>
      <Link
        aria-current={
          pathname.startsWith("/treatments") ? "page" : undefined
        }
        className={`dock-link${pathname.startsWith("/treatments") ? " is-active" : ""}`}
        href="/treatments"
      >
        <Sparkles aria-hidden="true" size={20} strokeWidth={1.7} />
        <span>Treatments</span>
      </Link>
      <button className="dock-link" onClick={openSearch} type="button">
        <Search aria-hidden="true" size={20} strokeWidth={1.7} />
        <span>Search</span>
      </button>
      <Link
        aria-current={pathname === "/cart" ? "page" : undefined}
        aria-label={`Cart${serviceIds.length ? `, ${serviceIds.length} selected services` : ""}`}
        className={`dock-link${pathname === "/cart" ? " is-active" : ""}`}
        href="/cart"
      >
        <ShoppingBag aria-hidden="true" size={20} strokeWidth={1.7} />
        <span>
          Cart
          {serviceIds.length > 0 && (
            <span aria-hidden="true" className="dock-cart-count">
              {serviceIds.length}
            </span>
          )}
        </span>
      </Link>
      <Link
        aria-current={pathname === "/profile" ? "page" : undefined}
        className={`dock-link${pathname === "/profile" ? " is-active" : ""}`}
        href="/profile"
      >
        <UserRound aria-hidden="true" size={20} strokeWidth={1.7} />
        <span>Profile</span>
      </Link>
    </nav>
  );
}

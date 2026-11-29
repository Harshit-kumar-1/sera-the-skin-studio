"use client";

import { Home, Search, ShoppingBag, Sparkles, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSiteActions } from "@/components/site-actions-provider";
import { useEffect, useRef } from "react";

export function MobileDock() {
  const { openSearch, showComingSoon } = useSiteActions();
  const dockRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    dockRef.current?.setAttribute("data-hydrated", "true");
  }, []);

  return (
    <nav
      aria-label="Mobile navigation"
      className="mobile-dock"
      ref={dockRef}
    >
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
        href="/#treatments"
      >
        <Sparkles aria-hidden="true" size={20} strokeWidth={1.7} />
        <span>Treatments</span>
      </Link>
      <button className="dock-link" onClick={openSearch} type="button">
        <Search aria-hidden="true" size={20} strokeWidth={1.7} />
        <span>Search</span>
      </button>
      <button
        className="dock-link"
        onClick={() => showComingSoon("Cart")}
        type="button"
      >
        <ShoppingBag aria-hidden="true" size={20} strokeWidth={1.7} />
        <span>Cart</span>
      </button>
      <button
        className="dock-link"
        onClick={() => showComingSoon("Profile")}
        type="button"
      >
        <UserRound aria-hidden="true" size={20} strokeWidth={1.7} />
        <span>Profile</span>
      </button>
    </nav>
  );
}

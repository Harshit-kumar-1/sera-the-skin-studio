"use client";

import { Home, Search, ShoppingBag, Sparkles, UserRound } from "lucide-react";
import { useSiteActions } from "@/components/site-actions-provider";
import { useEffect, useRef } from "react";

export function MobileDock() {
  const { openSearch, showComingSoon } = useSiteActions();
  const dockRef = useRef<HTMLElement>(null);

  useEffect(() => {
    dockRef.current?.setAttribute("data-hydrated", "true");
  }, []);

  return (
    <nav
      aria-label="Mobile navigation"
      className="mobile-dock"
      ref={dockRef}
    >
      <a aria-current="page" className="dock-link is-active" href="#home">
        <Home aria-hidden="true" size={20} strokeWidth={1.7} />
        <span>Home</span>
      </a>
      <a className="dock-link" href="#treatments">
        <Sparkles aria-hidden="true" size={20} strokeWidth={1.7} />
        <span>Treatments</span>
      </a>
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

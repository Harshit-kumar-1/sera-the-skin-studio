"use client";

import { Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/cart-provider";
import { useSiteActions } from "@/components/site-actions-provider";

const links = [
  { href: "/about", label: "Our philosophy" },
  { href: "/treatments", label: "Treatments" },
  { href: "/#results", label: "Our approach" },
  { href: "/#studio", label: "The studio" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const {
    closeMobileMenu,
    isMobileMenuOpen,
    openMobileMenu,
    openSearch,
  } = useSiteActions();
  const { serviceIds } = useCart();

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 24);

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <header
      className={`site-header${isScrolled ? " is-scrolled" : ""}`}
      ref={headerRef}
    >
      <Link
        aria-label="Studio Sera home"
        className="wordmark"
        data-motion="brand"
        href="/"
      >
        <span className="wordmark-name">SÉRA</span>
        <span className="wordmark-caption">SKIN STUDIO</span>
      </Link>

      <nav
        aria-label="Main navigation"
        className="desktop-nav"
        data-motion="nav"
      >
        {links.map((link) => (
          <Link href={link.href} key={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="header-actions" data-motion="header-actions">
        <button
          aria-controls="mobile-menu-dialog"
          aria-expanded={isMobileMenuOpen}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          className="mobile-menu-toggle"
          id="mobile-menu-toggle"
          onClick={isMobileMenuOpen ? closeMobileMenu : openMobileMenu}
          type="button"
        >
          {isMobileMenuOpen ? (
            <X aria-hidden="true" size={19} strokeWidth={1.7} />
          ) : (
            <Menu aria-hidden="true" size={19} strokeWidth={1.7} />
          )}
        </button>
        <button
          aria-label="Search treatments"
          className="header-tool"
          onClick={openSearch}
          type="button"
        >
          <Search aria-hidden="true" size={17} strokeWidth={1.7} />
          <span>Search</span>
        </button>
        <Link
          aria-label={`Cart${serviceIds.length ? `, ${serviceIds.length} selected services` : ""}`}
          className="header-tool"
          href="/cart"
        >
          <ShoppingBag aria-hidden="true" size={17} strokeWidth={1.7} />
          <span>Cart</span>
          {serviceIds.length > 0 && (
            <span aria-hidden="true" className="cart-count">
              {serviceIds.length}
            </span>
          )}
        </Link>
        <Link
          aria-current={pathname === "/profile" ? "page" : undefined}
          aria-label="Profile"
          className="header-tool"
          href="/profile"
        >
          <UserRound aria-hidden="true" size={17} strokeWidth={1.7} />
          <span>Profile</span>
        </Link>
        <Link className="header-booking" href="/booking">
          <span>Book a visit</span>
          <span aria-hidden="true" className="button-arrow">
            ↗
          </span>
        </Link>
      </div>
    </header>
  );
}

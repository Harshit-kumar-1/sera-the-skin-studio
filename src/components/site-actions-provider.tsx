"use client";

import { ArrowUpRight, Search, X } from "lucide-react";
import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { treatmentServices } from "@/data/treatment-catalog";

type SiteActions = {
  openSearch: () => void;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  isMobileMenuOpen: boolean;
};

type TouchOrigin = {
  x: number;
  y: number;
  canDragDrawer: boolean;
  isDraggingDrawer: boolean;
};

function setMobileMenuDialogOpen(
  dialog: HTMLDialogElement,
  shouldOpen: boolean,
) {
  if (shouldOpen) {
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
      dialog.querySelector<HTMLElement>("button, a[href]")?.focus();
    }

    return;
  }

  if (!dialog.hasAttribute("open")) return;

  if (typeof dialog.close === "function") {
    dialog.close();
  } else {
    dialog.removeAttribute("open");
  }

  if (typeof dialog.showModal !== "function") {
    document.getElementById("mobile-menu-toggle")?.focus();
  }
}

const SiteActionsContext = createContext<SiteActions | null>(null);

export function useSiteActions() {
  const actions = useContext(SiteActionsContext);

  if (!actions) {
    throw new Error("useSiteActions must be used within SiteActionsProvider.");
  }

  return actions;
}

export function SiteActionsProvider({ children }: { children: ReactNode }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileMenuDragging, setIsMobileMenuDragging] = useState(false);
  const [query, setQuery] = useState("");
  const searchDialogRef = useRef<HTMLDialogElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileMenuDialogRef = useRef<HTMLDialogElement>(null);
  const touchOriginRef = useRef<TouchOrigin | null>(null);
  const mobileMenuDragOffsetRef = useRef(0);

  const matchingTreatments = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) return treatmentServices.slice(0, 8);

    return treatmentServices
      .filter((treatment) =>
        `${treatment.name} ${treatment.categoryName} ${treatment.description}`
          .toLowerCase()
          .includes(normalizedQuery),
      )
      .slice(0, 8);
  }, [query]);

  useEffect(() => {
    if (!isSearchOpen) return;

    const dialog = searchDialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    searchInputRef.current?.focus();

    return () => {
      if (dialog?.open) dialog.close();
    };
  }, [isSearchOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;

    const scrollY = window.scrollY;
    const html = document.documentElement;
    const body = document.body;
    const previousStyles = {
      htmlOverflow: html.style.overflow,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyLeft: body.style.left,
      bodyRight: body.style.right,
      bodyWidth: body.style.width,
      bodyOverflow: body.style.overflow,
    };

    html.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";

    return () => {
      html.style.overflow = previousStyles.htmlOverflow;
      body.style.position = previousStyles.bodyPosition;
      body.style.top = previousStyles.bodyTop;
      body.style.left = previousStyles.bodyLeft;
      body.style.right = previousStyles.bodyRight;
      body.style.width = previousStyles.bodyWidth;
      body.style.overflow = previousStyles.bodyOverflow;
      window.scrollTo(0, scrollY);
    };
  }, [isSearchOpen]);

  useEffect(() => {
    const dialog = mobileMenuDialogRef.current;
    if (!dialog) return;

    setMobileMenuDialogOpen(dialog, isMobileMenuOpen);
  }, [isMobileMenuOpen]);

  const closeSearch = useCallback(() => {
    searchDialogRef.current?.close();
    setIsSearchOpen(false);
  }, []);

  const resetMobileMenuDrag = useCallback(() => {
    const dialog = mobileMenuDialogRef.current;
    dialog?.style.setProperty("--mobile-menu-drag-offset", "0px");
    dialog?.style.removeProperty("--mobile-menu-backdrop-alpha");
    mobileMenuDragOffsetRef.current = 0;
    setIsMobileMenuDragging(false);
  }, []);

  const openSearch = useCallback(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(true);
  }, []);

  const openMobileMenu = useCallback(() => {
    resetMobileMenuDrag();
    setIsSearchOpen(false);
    setIsMobileMenuOpen(true);
  }, [resetMobileMenuDrag]);

  const closeMobileMenu = useCallback(() => {
    if (!isMobileMenuOpen) return;
    resetMobileMenuDrag();
    setIsMobileMenuOpen(false);
  }, [isMobileMenuOpen, resetMobileMenuDrag]);

  useEffect(() => {
    function handleTouchStart(event: TouchEvent) {
      if (event.touches.length !== 1) {
        if (touchOriginRef.current?.isDraggingDrawer) {
          resetMobileMenuDrag();
        }
        touchOriginRef.current = null;
        return;
      }

      const touch = event.touches[0];
      const target = event.target;
      touchOriginRef.current = {
        x: touch.clientX,
        y: touch.clientY,
        canDragDrawer:
          target instanceof Element &&
          Boolean(target.closest(".mobile-menu-handle, .mobile-menu-heading")),
        isDraggingDrawer: false,
      };
    }

    function handleTouchMove(event: TouchEvent) {
      const origin = touchOriginRef.current;
      const touch = event.touches[0];
      if (
        !origin ||
        !touch ||
        !isMobileMenuOpen ||
        !origin.canDragDrawer
      ) {
        return;
      }

      const deltaX = touch.clientX - origin.x;
      const deltaY = touch.clientY - origin.y;
      const isDownwardGesture =
        deltaY > 0 && deltaY > Math.abs(deltaX) && deltaY >= 8;

      if (!origin.isDraggingDrawer && !isDownwardGesture) return;

      origin.isDraggingDrawer = true;
      event.preventDefault();

      const offset = Math.min(Math.max(deltaY, 0), window.innerHeight);
      const progress = 1 - offset / window.innerHeight;
      const dialog = mobileMenuDialogRef.current;
      dialog?.classList.add("is-dragging");
      mobileMenuDragOffsetRef.current = offset;
      dialog?.style.setProperty("--mobile-menu-drag-offset", `${offset}px`);
      dialog?.style.setProperty(
        "--mobile-menu-backdrop-alpha",
        `${0.42 * progress}`,
      );
      setIsMobileMenuDragging(true);
    }

    function handleTouchEnd(event: TouchEvent) {
      const origin = touchOriginRef.current;
      const touch = event.changedTouches[0];
      touchOriginRef.current = null;
      if (!origin || !touch) return;

      if (isMobileMenuOpen) {
        if (origin.isDraggingDrawer) {
          const closeThreshold = Math.max(100, window.innerHeight * 0.18);
          if (mobileMenuDragOffsetRef.current >= closeThreshold) {
            closeMobileMenu();
          } else {
            resetMobileMenuDrag();
          }
        }
        return;
      }

      const deltaX = touch.clientX - origin.x;
      const deltaY = touch.clientY - origin.y;
      const isHorizontalSwipe =
        Math.abs(deltaX) > 70 && Math.abs(deltaX) > Math.abs(deltaY);
      const startsAtRightEdge = origin.x >= window.innerWidth - 36;
      if (
        window.innerWidth <= 760 &&
        startsAtRightEdge &&
        isHorizontalSwipe &&
        deltaX < -70
      ) {
        openMobileMenu();
      }
    }

    function handleTouchCancel() {
      if (touchOriginRef.current?.isDraggingDrawer) {
        resetMobileMenuDrag();
      }
      touchOriginRef.current = null;
    }

    function handleResize() {
      if (window.innerWidth > 760 && isMobileMenuOpen) {
        closeMobileMenu();
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && isMobileMenuOpen) {
        closeMobileMenu();
      }

      const dialog = mobileMenuDialogRef.current;
      if (
        event.key !== "Tab" ||
        !isMobileMenuOpen ||
        !dialog ||
        typeof dialog.showModal === "function"
      ) {
        return;
      }

      const focusableElements =
        dialog.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      const firstElement = focusableElements.item(0);
      const lastElement = focusableElements.item(focusableElements.length - 1);

      if (
        !firstElement ||
        !lastElement ||
        !dialog.contains(document.activeElement)
      ) {
        event.preventDefault();
        firstElement?.focus();
      } else if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    if (isMobileMenuOpen) {
      window.addEventListener("touchmove", handleTouchMove, { passive: false });
    }
    window.addEventListener("touchcancel", handleTouchCancel);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      if (isMobileMenuOpen) {
        window.removeEventListener("touchmove", handleTouchMove);
      }
      window.removeEventListener("touchcancel", handleTouchCancel);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [
    closeMobileMenu,
    isMobileMenuOpen,
    openMobileMenu,
    resetMobileMenuDrag,
  ]);

  const actions = useMemo(
    () => ({
      closeMobileMenu,
      isMobileMenuOpen,
      openMobileMenu,
      openSearch,
    }),
    [
      closeMobileMenu,
      isMobileMenuOpen,
      openMobileMenu,
      openSearch,
    ],
  );

  return (
    <SiteActionsContext.Provider value={actions}>
      {children}
      {isSearchOpen && (
        <dialog
          className="search-overlay"
          data-lenis-prevent
          onCancel={(event) => {
            event.preventDefault();
            closeSearch();
          }}
          onClose={() => setIsSearchOpen(false)}
          onKeyDown={(event) => {
            if (event.key === "Escape") closeSearch();
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeSearch();
          }}
          onWheel={(event) => {
            const target = event.target;
            if (
              target instanceof Element &&
              target.closest(".search-results")
            ) {
              return;
            }

            const results =
              searchDialogRef.current?.querySelector<HTMLElement>(
                ".search-results",
              );
            if (!results) return;

            results.scrollTop += event.deltaY;
          }}
          ref={searchDialogRef}
        >
          <section
            aria-labelledby="treatment-search-title"
            className="search-panel"
          >
            <div className="search-panel-heading">
              <div>
                <p className="eyebrow">FIND YOUR RITUAL</p>
                <h2 id="treatment-search-title">What feels right?</h2>
              </div>
              <button
                aria-label="Close treatment search"
                className="icon-button"
                onClick={closeSearch}
                type="button"
              >
                <X aria-hidden="true" size={20} />
              </button>
            </div>
            <label className="search-field">
              <Search aria-hidden="true" size={18} />
              <span className="visually-hidden">Search treatments</span>
              <input
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Try skin, glow, wellbeing..."
                ref={searchInputRef}
                type="search"
                value={query}
              />
            </label>
            <div aria-live="polite" className="search-results">
              {matchingTreatments.length ? (
                matchingTreatments.map((treatment) => (
                  <Link
                    className="search-result"
                    href={`/treatments/${treatment.categorySlug}/${treatment.slug}`}
                    key={treatment.id}
                    onClick={closeSearch}
                  >
                    <span>
                      <small>{treatment.categoryName}</small>
                      <strong>{treatment.name}</strong>
                    </span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                ))
              ) : (
                <p className="search-empty">
                  No treatments match that search. Try another word.
                </p>
              )}
            </div>
          </section>
        </dialog>
      )}
      <dialog
        aria-describedby="mobile-menu-description"
        aria-labelledby="mobile-menu-title"
        aria-modal="true"
        className={`mobile-menu-overlay${isMobileMenuDragging ? " is-dragging" : ""}`}
        id="mobile-menu-dialog"
        role="dialog"
        onCancel={(event) => {
          event.preventDefault();
          closeMobileMenu();
        }}
        onClose={() => {
          setIsMobileMenuOpen(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMobileMenu();
        }}
        ref={mobileMenuDialogRef}
      >
        <section className="mobile-menu-sheet">
          <div aria-hidden="true" className="mobile-menu-handle" />
          <div className="mobile-menu-heading">
            <div>
              <p className="eyebrow">EXPLORE SÉRA</p>
              <h2 id="mobile-menu-title">
                More to <em>discover.</em>
              </h2>
              <p id="mobile-menu-description">
                Learn about our approach, studio, and how to get in touch.
              </p>
            </div>
            <button
              aria-label="Close menu"
              className="icon-button"
              onClick={closeMobileMenu}
              type="button"
            >
              <X aria-hidden="true" size={20} />
            </button>
          </div>
          <nav aria-label="More pages" className="mobile-menu-links">
            {[
              { href: "/about", label: "About the studio" },
              { href: "/#results", label: "Our approach" },
              { href: "/#studio", label: "The studio" },
              { href: "/contact", label: "Contact" },
            ].map((link) => (
              <Link
                href={link.href}
                key={link.href}
                onClick={closeMobileMenu}
              >
                {link.label}
                <ArrowUpRight aria-hidden="true" size={17} />
              </Link>
            ))}
          </nav>
          <Link
            className="button button-dark mobile-menu-booking"
            href="/booking"
            onClick={closeMobileMenu}
          >
            Book a visit
          </Link>
          <p aria-hidden="true" className="mobile-menu-swipe-hint">
            Drag the top handle down to close
          </p>
        </section>
      </dialog>
    </SiteActionsContext.Provider>
  );
}

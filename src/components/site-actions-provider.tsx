"use client";

import { Search, X } from "lucide-react";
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
  showComingSoon: (feature: "Profile") => void;
};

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
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");
  const searchDialogRef = useRef<HTMLDialogElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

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

  const closeSearch = useCallback(() => {
    searchDialogRef.current?.close();
    setIsSearchOpen(false);
  }, []);

  const openSearch = useCallback(() => {
    setNotice("");
    setIsSearchOpen(true);
  }, []);

  const showComingSoon = useCallback((feature: "Profile") => {
    setIsSearchOpen(false);
    setNotice(`${feature} will be added in a later project milestone.`);
  }, []);

  const actions = useMemo(
    () => ({ openSearch, showComingSoon }),
    [openSearch, showComingSoon],
  );

  return (
    <SiteActionsContext.Provider value={actions}>
      {children}
      {isSearchOpen && (
        <dialog
          className="search-overlay"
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
      <p aria-live="polite" className="site-notice" role="status">
        {notice}
      </p>
    </SiteActionsContext.Provider>
  );
}

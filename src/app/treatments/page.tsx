import type { Metadata } from "next";
import { TreatmentCategoryCard } from "@/components/treatment-category-card";
import { treatmentCategories } from "@/data/treatment-catalog";

export const metadata: Metadata = {
  title: "Treatments",
  description:
    "Browse sample waxing, facial, brow, nail, and hair treatments on the fictional Séra Skin Studio portfolio website.",
};

export default function TreatmentsPage() {
  return (
    <main className="catalog-page">
      <header className="catalog-heading">
        <p className="eyebrow">FIND YOUR RITUAL</p>
        <h1>
          Treatments for <em>you.</em>
        </h1>
        <p>
          Browse the treatment collections and choose a service to learn more.
          All prices shown are temporary prototype examples.
        </p>
      </header>

      <section
        aria-label="Treatment categories"
        className="catalog-category-grid"
      >
        {treatmentCategories.map((category, index) => (
          <TreatmentCategoryCard
            category={category}
            key={category.slug}
            priority={index === 0}
          />
        ))}
      </section>
    </main>
  );
}

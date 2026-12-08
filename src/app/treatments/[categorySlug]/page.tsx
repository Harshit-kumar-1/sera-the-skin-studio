import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteLoader } from "@/components/site-loader";
import { TreatmentServiceCard } from "@/components/treatment-service-card";
import {
  getTreatmentCategory,
  treatmentCategories,
  treatmentServices,
} from "@/data/treatment-catalog";

type CategoryPageProps = {
  params: Promise<{ categorySlug: string }>;
};

export function generateStaticParams() {
  return treatmentCategories.map(({ slug }) => ({ categorySlug: slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { categorySlug } = await params;
  const category = getTreatmentCategory(categorySlug);

  if (!category) return { title: "Treatment not found", robots: { index: false } };

  return {
    title: category.name,
    description: `${category.description} Sample content for the fictional Séra Skin Studio portfolio website; details and prices are illustrative only.`,
  };
}

export default function TreatmentCategoryPage({
  params,
}: CategoryPageProps) {
  return (
    <Suspense fallback={<SiteLoader />}>
      <TreatmentCategoryContent params={params} />
    </Suspense>
  );
}

async function TreatmentCategoryContent({ params }: CategoryPageProps) {
  const { categorySlug } = await params;
  const category = getTreatmentCategory(categorySlug);

  if (!category) notFound();

  const services = treatmentServices.filter(
    (service) => service.categorySlug === categorySlug,
  );

  return (
    <main className="catalog-page">
      <nav aria-label="Breadcrumb" className="catalog-breadcrumb">
        <Link href="/treatments">Treatments</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{category.name}</span>
      </nav>
      <header className="catalog-heading catalog-category-heading">
        <p className="eyebrow">
          {String(services.length).padStart(2, "0")} SERVICES
        </p>
        <h1>{category.name}</h1>
        <p>
          {category.description} Prices are temporary prototype examples, not
          confirmed salon rates.
        </p>
      </header>
      <section aria-label={`${category.name} services`} className="catalog-service-grid">
        {services.map((service) => (
          <TreatmentServiceCard key={service.id} service={service} />
        ))}
      </section>
    </main>
  );
}

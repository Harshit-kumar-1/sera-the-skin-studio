import { Suspense } from "react";
import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { SiteLoader } from "@/components/site-loader";
import {
  formatTreatmentPrice,
  getTreatmentCategory,
  getTreatmentService,
  treatmentServices,
} from "@/data/treatment-catalog";

type TreatmentDetailPageProps = {
  params: Promise<{ categorySlug: string; treatmentSlug: string }>;
};

export function generateStaticParams() {
  return treatmentServices.map(({ categorySlug, slug }) => ({
    categorySlug,
    treatmentSlug: slug,
  }));
}

export async function generateMetadata({
  params,
}: TreatmentDetailPageProps): Promise<Metadata> {
  const { categorySlug, treatmentSlug } = await params;
  const service = getTreatmentService(categorySlug, treatmentSlug);

  if (!service) return { title: "Treatment not found", robots: { index: false } };

  return {
    title: service.name,
    description: `${service.name} is a sample ${service.categoryName.toLowerCase()} listing on the fictional Séra Skin Studio portfolio website. Service details and prices are illustrative only.`,
  };
}

export default function TreatmentDetailPage({
  params,
}: TreatmentDetailPageProps) {
  return (
    <Suspense fallback={<SiteLoader />}>
      <TreatmentDetailContent params={params} />
    </Suspense>
  );
}

async function TreatmentDetailContent({ params }: TreatmentDetailPageProps) {
  const { categorySlug, treatmentSlug } = await params;
  const service = getTreatmentService(categorySlug, treatmentSlug);
  const category = getTreatmentCategory(categorySlug);

  if (!service || !category) notFound();

  return (
    <main className="service-detail-page">
      <nav aria-label="Breadcrumb" className="catalog-breadcrumb">
        <Link href="/treatments">Treatments</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/treatments/${category.slug}`}>{category.name}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{service.name}</span>
      </nav>

      <div className="service-detail-layout">
        <div className="service-detail-image">
          <Image
            alt={service.imageAlt}
            className="cover-image"
            fill
            priority
            sizes="(max-width: 760px) 90vw, 52vw"
            src={service.image}
          />
        </div>
        <section aria-labelledby="service-detail-title" className="service-detail-copy">
          <p className="eyebrow">{category.name}</p>
          <h1 id="service-detail-title">{service.name}</h1>
          <p>{service.description}</p>
          <div className="service-detail-price">
            <span>{formatTreatmentPrice(service.price)}</span>
            <span>Prototype price · sample only</span>
          </div>
          <p className="service-detail-disclaimer">
            This sample price is for the portfolio prototype and is not a
            confirmed salon rate. The studio can confirm current pricing and
            service details before your visit.
          </p>
          <div className="service-detail-actions">
            <AddToCartButton
              className="button button-outline"
              serviceId={service.id}
            />
            <Link
              className="button button-dark"
              href={`/booking?services=${encodeURIComponent(service.id)}`}
            >
              Book this service <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <Link
            className="text-link text-link-arrow service-detail-back"
            href={`/treatments/${category.slug}`}
          >
            Back to {category.name} <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </div>
    </main>
  );
}

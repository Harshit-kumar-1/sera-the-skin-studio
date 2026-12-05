import { Suspense } from "react";
import type { Metadata } from "next";
import { BookingForm } from "@/components/booking-form";
import { treatmentServices } from "@/data/treatment-catalog";

export const metadata: Metadata = {
  title: "Book a visit | Séra Skin Studio",
  description:
    "Share your appointment preferences with Séra Skin Studio. Your request is not confirmed until the studio responds.",
};

type BookingPageProps = {
  searchParams: Promise<{
    service?: string | string[];
    services?: string | string[];
  }>;
};

export default async function BookingPage({
  searchParams,
}: BookingPageProps) {
  return (
    <Suspense fallback={<BookingLoadingState />}>
      <BookingPageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function BookingPageContent({ searchParams }: BookingPageProps) {
  const params = await searchParams;
  const requestedServices = [params.service, params.services].flatMap((value) =>
    Array.isArray(value) ? value : value ? [value] : [],
  );
  const initialServiceIds = [
    ...new Set(
      requestedServices.filter((serviceId) =>
        treatmentServices.some((service) => service.id === serviceId),
      ),
    ),
  ];

  return <BookingForm initialServiceIds={initialServiceIds} />;
}

function BookingLoadingState() {
  return (
    <main aria-busy="true" className="booking-page">
      <div className="booking-shell">
        <header className="booking-heading">
          <p className="eyebrow">A MOMENT, JUST FOR YOU</p>
          <h1>
            Plan your <em>visit.</em>
          </h1>
          <p>Preparing your appointment request form…</p>
        </header>
      </div>
    </main>
  );
}

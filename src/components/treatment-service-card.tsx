import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-cart-button";
import {
  formatTreatmentPrice,
  type TreatmentService,
} from "@/data/treatment-catalog";

export function TreatmentServiceCard({
  service,
}: {
  service: TreatmentService;
}) {
  return (
    <article className="catalog-service-card">
      <Link
        aria-label={`View ${service.name} details`}
        className="catalog-service-image"
        href={`/treatments/${service.categorySlug}/${service.slug}`}
      >
        <Image
          alt={service.imageAlt}
          className="cover-image"
          fill
          sizes="(max-width: 600px) 88vw, (max-width: 1000px) 44vw, 28vw"
          src={service.image}
        />
      </Link>
      <div className="catalog-service-copy">
        <p className="eyebrow">{service.categoryName}</p>
        <h2>
          <Link href={`/treatments/${service.categorySlug}/${service.slug}`}>
            {service.name}
          </Link>
        </h2>
        <div className="catalog-service-price">
          <span>{formatTreatmentPrice(service.price)}</span>
          <span>Prototype price</span>
        </div>
        <AddToCartButton
          className="catalog-add-button"
          serviceId={service.id}
        />
      </div>
    </article>
  );
}

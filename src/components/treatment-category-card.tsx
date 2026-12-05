import Image from "next/image";
import Link from "next/link";
import type { TreatmentCategory } from "@/data/treatment-catalog";

export function TreatmentCategoryCard({
  category,
  priority = false,
}: {
  category: TreatmentCategory;
  priority?: boolean;
}) {
  return (
    <article className="catalog-category-card">
      <Link
        aria-label={`Explore ${category.name}`}
        className="catalog-category-image"
        href={`/treatments/${category.slug}`}
      >
        <Image
          alt={category.imageAlt}
          className="cover-image"
          fill
          priority={priority}
          sizes="(max-width: 760px) 90vw, (max-width: 1100px) 44vw, 30vw"
          src={category.image}
        />
        <span aria-hidden="true" className="catalog-category-arrow">
          ↗
        </span>
      </Link>
      <div className="catalog-category-copy">
        <p className="eyebrow">
          {String(category.serviceCount).padStart(2, "0")} SERVICES
        </p>
        <h2>
          <Link href={`/treatments/${category.slug}`}>{category.name}</Link>
        </h2>
        <p>{category.description}</p>
        <Link
          className="text-link text-link-arrow"
          href={`/treatments/${category.slug}`}
        >
          View treatments <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}

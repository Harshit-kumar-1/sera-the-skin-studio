import Image from "next/image";
import Link from "next/link";
import type { Treatment } from "@/data/treatments";

type TreatmentCardProps = {
  treatment: Treatment;
  featured?: boolean;
};

export function TreatmentCard({
  treatment,
  featured = false,
}: TreatmentCardProps) {
  return (
    <article
      className={`treatment-card${featured ? " treatment-card-featured" : ""}`}
      id={treatment.id}
    >
      <Link
        aria-label={`Explore ${treatment.name} treatments`}
        className="treatment-image-link"
        href="/treatments"
      >
        <div className="treatment-image">
          <Image
            alt={treatment.imageAlt}
            className="cover-image"
            fill
            sizes="(max-width: 720px) 88vw, (max-width: 1100px) 46vw, 35vw"
            src={treatment.image}
          />
          <span className="treatment-number">{treatment.number}</span>
          <span aria-hidden="true" className="image-arrow">
            ↗
          </span>
        </div>
      </Link>
      <div className="treatment-card-copy">
        <p className="eyebrow">{treatment.category}</p>
        <h3>{treatment.name}</h3>
        <p>{treatment.description}</p>
        <Link className="text-link text-link-arrow" href="/treatments">
          Explore treatments <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}

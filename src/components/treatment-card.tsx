import Image from "next/image";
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
      <a
        aria-label={`Ask us about ${treatment.name}`}
        className="treatment-image-link"
        href="#contact"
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
      </a>
      <div className="treatment-card-copy">
        <p className="eyebrow">{treatment.category}</p>
        <h3>{treatment.name}</h3>
        <p>{treatment.description}</p>
      </div>
    </article>
  );
}

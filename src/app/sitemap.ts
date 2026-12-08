import type { MetadataRoute } from "next";
import {
  treatmentCategories,
  treatmentServices,
} from "@/data/treatment-catalog";
import { SITE_URL } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    { url: `${SITE_URL}/about` },
    { url: `${SITE_URL}/treatments` },
    ...treatmentCategories.map(({ slug }) => ({
      url: `${SITE_URL}/treatments/${slug}`,
    })),
    ...treatmentServices.map(({ categorySlug, slug }) => ({
      url: `${SITE_URL}/treatments/${categorySlug}/${slug}`,
    })),
  ];
}

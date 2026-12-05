export type TreatmentCategory = {
  slug: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  serviceCount: number;
};

export type TreatmentService = {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  description: string;
  price: number;
  image: string;
  imageAlt: string;
};

type CategorySource = Omit<TreatmentCategory, "serviceCount"> & {
  priceStart: number;
  priceStep: number;
  serviceNames: string[];
  images: string[];
};

const categorySources: CategorySource[] = [
  {
    slug: "waxing-hair-removal",
    name: "Waxing & Hair Removal",
    description:
      "Explore hair-removal services and find an option to discuss with the studio.",
    image: "/images/treatments/waxing.jfif",
    imageAlt: "Waxing and hair-removal service",
    priceStart: 199,
    priceStep: 100,
    images: [
      "/images/treatments/waxing.jfif",
      "/images/treatments/arm_waxing.jfif",
      "/images/treatments/leg_waxing.jfif",
      "/images/treatments/leg_waxing_2.jfif",
    ],
    serviceNames: [
      "Full Arms Waxing",
      "Half Arms Waxing",
      "Underarms Waxing",
      "Full Legs Waxing",
      "Half Legs Waxing",
      "Full Body Waxing",
      "Bikini Waxing",
      "Brazilian Waxing",
      "Upper Lip Waxing",
      "Chin Waxing",
      "Face Waxing",
      "Back Waxing",
      "Stomach Waxing",
      "Rica Waxing",
      "Chocolate Waxing",
      "Honey Waxing",
    ],
  },
  {
    slug: "facial-skin-treatments",
    name: "Facial & Skin Treatments",
    description:
      "Browse facial and skin-care services, then ask the studio which option suits your visit.",
    image: "/images/treatments/facial_3.jfif",
    imageAlt: "Facial and skin treatment",
    priceStart: 699,
    priceStep: 200,
    images: [
      "/images/treatments/facial_3.jfif",
      "/images/treatments/facial_5.jfif",
      "/images/treatments/faxial.jfif",
      "/images/treatments/faxial_1.jfif",
      "/images/treatments/faxial_4.jfif",
    ],
    serviceNames: [
      "Classic Cleanup",
      "Fruit Facial",
      "Gold Facial",
      "Diamond Facial",
      "Pearl Facial",
      "Anti-Aging Facial",
      "Hydrating Facial",
      "Brightening Facial",
      "De-Tan Facial",
      "Acne Control Facial",
      "Sensitive Skin Facial",
      "Vitamin C Facial",
      "Korean Glass Skin Facial",
      "HydraFacial",
      "Oxygen Facial",
      "Face Bleach",
      "Face De-Tan Treatment",
      "Skin Polishing",
    ],
  },
  {
    slug: "brow-eyelash-treatments",
    name: "Brow & Eyelash Treatments",
    description:
      "Discover brow and lash services and choose what you would like to ask the studio about.",
    image: "/images/treatments/brows.jfif",
    imageAlt: "Brow and eyelash treatment",
    priceStart: 149,
    priceStep: 75,
    images: [
      "/images/treatments/brows.jfif",
      "/images/treatments/eyebrow.jfif",
      "/images/treatments/brow_coloring.jfif",
      "/images/treatments/eyelesh.jfif",
      "/images/treatments/eyelesh_2.jfif",
    ],
    serviceNames: [
      "Eyebrow Shaping & Designing",
      "Eyebrow Threading",
      "Eyebrow Waxing",
      "Eyebrow Tinting",
      "Eyebrow Lamination",
      "Brow Lift",
      "Brow Lamination & Tint",
      "Eyelash Extensions",
      "Classic Lash Extensions",
      "Volume Lash Extensions",
      "Hybrid Lash Extensions",
      "Eyelash Lift",
      "Eyelash Lift & Tint",
      "Eyelash Tinting",
      "Lash Removal",
    ],
  },
  {
    slug: "nail-treatments",
    name: "Manicure, Pedicure & Nail Treatments",
    description:
      "Explore manicure, pedicure, and nail-care services available to request.",
    image: "/images/treatments/nails_treatment_banner.jfif",
    imageAlt: "Manicure, pedicure, and nail treatment",
    priceStart: 299,
    priceStep: 150,
    images: [
      "/images/treatments/nails_treatment_banner.jfif",
      "/images/treatments/manicure.jfif",
      "/images/treatments/manicure_1.jfif",
      "/images/treatments/padicure.jfif",
      "/images/treatments/nails_treatment.jfif",
      "/images/treatments/nails_treatment_22.jfif",
    ],
    serviceNames: [
      "Classic Manicure",
      "Classic Pedicure",
      "Spa Manicure",
      "Spa Pedicure",
      "Gel Manicure",
      "Gel Pedicure",
      "French Manicure",
      "Nail Extensions",
      "Acrylic Nail Extensions",
      "Gel Nail Extensions",
      "Polygel Nail Extensions",
      "Nail Art & Designs",
      "Nail Refilling",
      "Nail Removal",
      "Cuticle Care",
      "Paraffin Wax Treatment",
      "Foot Scrubbing & Care",
      "Heel Crack Treatment",
    ],
  },
  {
    slug: "hair-treatments-styling",
    name: "Hair Treatments & Styling",
    description:
      "Browse hair services and share your preferred service with the studio.",
    image: "/images/treatments/hair_treatment_banner.jfif",
    imageAlt: "Hair treatment and styling service",
    priceStart: 499,
    priceStep: 250,
    images: [
      "/images/treatments/hair_treatment_banner.jfif",
      "/images/treatments/hair_treatment_1.jfif",
      "/images/treatments/hait_treatments.jfif",
      "/images/treatments/hair_stylish_with_client.jfif",
    ],
    serviceNames: [
      "Haircut & Trimming",
      "Hair Wash & Blow Dry",
      "Hair Styling",
      "Hair Straightening",
      "Hair Smoothening",
      "Keratin Treatment",
      "Hair Botox",
      "Hair Spa",
      "Deep Conditioning",
      "Hair Rebonding",
      "Hair Colouring",
      "Global Hair Colour",
      "Root Touch-Up",
      "Highlights",
      "Balayage",
      "Ombre Hair Colour",
      "Scalp Treatment",
      "Anti-Dandruff Treatment",
      "Hair Fall Control Treatment",
      "Bridal Hairstyling",
    ],
  },
];

export const treatmentCategories: TreatmentCategory[] = categorySources.map(
  (category) => ({
    slug: category.slug,
    name: category.name,
    description: category.description,
    image: category.image,
    imageAlt: category.imageAlt,
    serviceCount: category.serviceNames.length,
  }),
);

function toSlug(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const treatmentServices: TreatmentService[] = categorySources.flatMap(
  (category) =>
    category.serviceNames.map((name, index) => {
      const slug = toSlug(name);

      return {
        id: `${category.slug}--${slug}`,
        slug,
        name,
        categorySlug: category.slug,
        categoryName: category.name,
        description:
          "Prototype service listing. Confirm the exact inclusions and suitability with the studio.",
        price: category.priceStart + (index % 5) * category.priceStep,
        image: category.images[index % category.images.length],
        imageAlt: `${name} service`,
      };
    }),
);

export function getTreatmentCategory(slug: string) {
  return treatmentCategories.find((category) => category.slug === slug);
}

export function getTreatmentService(categorySlug: string, slug: string) {
  return treatmentServices.find(
    (service) =>
      service.categorySlug === categorySlug && service.slug === slug,
  );
}

export function formatTreatmentPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    currency: "INR",
    maximumFractionDigits: 0,
    style: "currency",
  }).format(price);
}

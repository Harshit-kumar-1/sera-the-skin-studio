export type Treatment = {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const treatments: Treatment[] = [
  {
    id: "skin-renewal",
    number: "01",
    name: "Skin renewal",
    category: "SKIN",
    description:
      "Thoughtful facials to bring comfort, clarity, and a natural-looking glow to your routine.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "A calm facial treatment in a softly lit studio",
  },
  {
    id: "advanced-care",
    number: "02",
    name: "Advanced skin care",
    category: "PERSONALIZED CARE",
    description:
      "A considered approach to your skin's changing needs, shaped around a personal consultation.",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Close-up portrait with natural, luminous skin",
  },
  {
    id: "beauty-glow",
    number: "03",
    name: "The glow ritual",
    category: "BEAUTY",
    description:
      "A little time set aside for feel-good care, gentle polish, and a moment to reset.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Minimal skincare products arranged in warm natural light",
  },
  {
    id: "body-wellness",
    number: "04",
    name: "Body & wellbeing",
    category: "WELLBEING",
    description:
      "Restorative self-care experiences designed to help you slow down and feel more at ease.",
    image:
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "A peaceful treatment room prepared for a wellness visit",
  },
];

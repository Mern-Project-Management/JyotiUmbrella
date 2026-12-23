export interface BrandFaqItem {
  question: string;
  answer: string;
}

export interface BrandsPageContent {
  heroEyebrow: string;
  heroHeading: string;
  heroDescription: string;
  primaryCtaText: string;
  secondaryCtaText: string;
  comparisonHeading: string;
  faqHeading: string;
  faqs: BrandFaqItem[];
  ctaHeading: string;
  ctaDescription: string;
  seoTitle: string;
  seoDescription: string;
}

export const DEFAULT_BRANDS_PAGE_CONTENT: BrandsPageContent = {
  heroEyebrow: "JYOTI UMBRELLA / HOUSE OF BRANDS",
  heroHeading: "One Umbrella Legacy.\nThree Distinct Identities.",
  heroDescription:
    "Discover the world of E·Series, Kidrella and Vevey — three distinctive umbrella brands bringing together everyday protection, thoughtful design and style.",
  primaryCtaText: "Explore Our Brands",
  secondaryCtaText: "View Collections",
  comparisonHeading: "Different Identities. One Legacy.",
  faqHeading: "Frequently Asked Questions",
  faqs: [
    {
      question: "What umbrella brands does Jyoti offer?",
      answer:
        "Jyoti Umbrella houses three distinctive brands: E·Series for contemporary everyday protection and modern lifestyles, Kidrella for playful and colorful children's designs, and Vevey (including Arya by Vevey) for refined, contemporary luxury styling.",
    },
    {
      question: "What is the difference between E·Series, Kidrella and Vevey?",
      answer:
        "E·Series focuses on everyday versatility, practical auto-open mechanisms, and dependable all-weather performance. Kidrella celebrates cheerful rainy-day experiences with vibrant, playful canopies. Vevey emphasizes contemporary styling, elegant details, and distinctive finishes.",
    },
    {
      question: "How can I explore products by brand?",
      answer:
        "You can use the interactive brand navigation bar at the top of this page to jump to any brand showcase, or filter the Explore the Collections section below using the All Collections, E·Series, Kidrella, and Vevey tabs.",
    },
    {
      question: "Are corporate umbrella orders available?",
      answer:
        "Yes. Jyoti Umbrella provides dedicated corporate and institutional umbrella solutions with bulk manufacturing capacity, custom branding, and pan-India dispatch. Visit our Corporate Solutions page or contact our team for tailored quotes.",
    },
    {
      question: "Can I request customized umbrellas?",
      answer:
        "Yes, we offer custom umbrella manufacturing including canopy printing, handle branding, and bespoke colorways for corporate gifting, events, and retail partners.",
    },
    {
      question: "How can I enquire about wholesale pricing?",
      answer:
        "You can submit a wholesale or bulk enquiry directly through our Contact Us page or by clicking the Inquire button on any product page. Our trade team responds with MOQ details and pricing.",
    },
    {
      question: "How can I contact the Jyoti Umbrella team?",
      answer:
        "You can reach our team anytime via the Contact Our Team button below, through the Contact Us page, or by requesting a product catalogue.",
    },
  ],
  ctaHeading: "Find Your Umbrella Identity.",
  ctaDescription:
    "Explore our collections or connect with our team for product and corporate enquiries.",
  seoTitle: "Our Brands | E·Series, Kidrella & Vevey | Jyoti Umbrella",
  seoDescription:
    "Explore Jyoti Umbrella's House of Brands: E·Series, Kidrella, and Vevey. Discover contemporary everyday protection, playful kids' designs, and refined styling.",
};

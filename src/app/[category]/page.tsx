import { use } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PRODUCT_CATEGORIES } from "@/data/productCategoriesData";
import CategoryCatalogPageContent from "@/components/products/CategoryCatalogPageContent";

export async function generateStaticParams() {
  return PRODUCT_CATEGORIES.map((cat) => ({
    category: cat.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = PRODUCT_CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    return {
      title: "Category Not Found | Jyoti Umbrella",
      description: "The requested umbrella collection could not be found.",
    };
  }

  return {
    title: `${category.name} | Jyoti Umbrella Performance Collections`,
    description: category.description,
    openGraph: {
      title: `${category.name} | Jyoti Umbrella`,
      description: category.description,
      images: [
        {
          url: category.images?.duo || `/images/products/categories/${category.slug}/duo.jpg`,
          alt: category.name,
        },
      ],
    },
  };
}

export default function DynamicCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = use(params);
  const category = PRODUCT_CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  return <CategoryCatalogPageContent categorySlug={slug} />;
}

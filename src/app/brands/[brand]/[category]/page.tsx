import { notFound } from "next/navigation";
import { ALL_PRODUCTS } from "@/data/productsData";
import BrandCategoryPageContent from "@/components/products/BrandCategoryPageContent";

function slugToBrand(slug: string): string | undefined {
  const normalized = slug.toLowerCase().trim();
  if (normalized === "eseries") return "ESERIES";
  if (normalized === "arya-by-vevey") return "ARYA BY VEVEY";
  return undefined;
}

export default async function BrandCategoryPage({
  params,
}: {
  params: Promise<{ brand: string; category: string }>;
}) {
  const { brand, category } = await params;
  const brandName = slugToBrand(brand);
  const categoryName = category.toUpperCase();

  if (!brandName || (categoryName !== "GENTS" && categoryName !== "LADIES")) {
    notFound();
  }

  const products = ALL_PRODUCTS.filter(
    (p) => p.brand === brandName && p.categoryName === categoryName
  );

  if (products.length === 0) {
    notFound();
  }

  return (
    <BrandCategoryPageContent
      brandName={brandName}
      categoryName={categoryName}
      products={products}
    />
  );
}

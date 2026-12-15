import { notFound } from "next/navigation";
import { ALL_PRODUCTS } from "@/data/productsData";
import BrandCategoryPageContent from "@/components/products/BrandCategoryPageContent";

function slugToBrand(slug: string): string | undefined {
  const normalized = slug.toLowerCase().trim();
  if (normalized === "eseries") return "ESERIES";
  if (normalized === "arya-by-vevey") return "ARYA BY VEVEY";
  return undefined;
}

export default async function BrandPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand } = await params;
  const brandName = slugToBrand(brand);

  if (!brandName) {
    notFound();
  }

  const products = ALL_PRODUCTS.filter((p) => p.brand === brandName);

  return (
    <BrandCategoryPageContent
      brandName={brandName}
      products={products}
    />
  );
}

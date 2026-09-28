import { use } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ALL_PRODUCTS, getProductBySlug } from "@/data/productsData";
import ProductDetailPageContent from "@/components/products/ProductDetailPageContent";

export async function generateStaticParams() {
  return ALL_PRODUCTS.map((p) => ({
    category: p.category,
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | Jyoti Umbrella",
      description: "The requested umbrella model could not be found.",
    };
  }

  return {
    title: `${product.name} | Jyoti Umbrella ${product.categoryName}`,
    description: product.description,
    openGraph: {
      title: `${product.name} | Jyoti Umbrella`,
      description: product.description,
      images: [
        {
          url: product.images[0]?.src || `/images/products/categories/${product.category}/duo.jpg`,
          alt: product.name,
        },
      ],
    },
  };
}

export default function DynamicCategoryProductDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = use(params);
  const product = getProductBySlug(slug);

  if (!product || product.category !== category) {
    notFound();
  }

  return <ProductDetailPageContent product={product} />;
}

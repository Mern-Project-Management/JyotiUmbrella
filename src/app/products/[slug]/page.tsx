"use client";

import { use } from "react";
import { notFound, redirect } from "next/navigation";
import { PRODUCT_CATEGORIES } from "@/data/productCategoriesData";
import { getProductBySlug } from "@/data/productsData";

export default function ProductsRedirectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);

  // 1. If this slug is a category, redirect to top-level /:category
  const category = PRODUCT_CATEGORIES.find((cat) => cat.slug === slug);
  if (category) {
    redirect(`/${slug}`);
  }

  // 2. If this slug is a product, redirect to /:category/:product_slug
  const product = getProductBySlug(slug);
  if (product) {
    redirect(`/${product.category}/${product.slug}`);
  }

  // 3. Not found
  notFound();
}

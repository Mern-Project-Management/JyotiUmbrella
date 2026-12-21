import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";
import type { CategoryDoc, ProductDoc } from "@/types/catalogue";

let indexesEnsured = false;

export async function ensureCatalogueIndexes() {
  if (indexesEnsured) return;
  const db = await getDb();
  await Promise.all([
    db.collection("categories").createIndex({ slug: 1 }, { unique: true }),
    db.collection("categories").createIndex({ sortOrder: 1 }),
    db.collection("products").createIndex({ slug: 1 }, { unique: true }),
    db.collection("products").createIndex({ modelCode: 1 }, { unique: true, sparse: true }),
    db.collection("products").createIndex({ categoryId: 1, sortOrder: 1 }),
  ]);
  indexesEnsured = true;
}

export async function listCategories(opts?: {
  type?: string;
  featured?: boolean;
  search?: string;
  activeOnly?: boolean;
  page?: number;
  limit?: number;
}) {
  await ensureCatalogueIndexes();
  const db = await getDb();
  const filter: Record<string, unknown> = {};
  if (opts?.activeOnly !== false) filter.isActive = { $ne: false };
  if (opts?.type && opts.type !== "All") filter.type = opts.type;
  if (opts?.featured) filter.isFeatured = true;
  if (opts?.search) {
    filter.$or = [
      { name: { $regex: opts.search, $options: "i" } },
      { description: { $regex: opts.search, $options: "i" } },
    ];
  }

  const page = Math.max(1, opts?.page || 1);
  const limit = Math.max(1, Math.min(100, opts?.limit || 50));
  const total = await db.collection("categories").countDocuments(filter);
  const items = await db
    .collection<CategoryDoc>("categories")
    .find(filter)
    .sort({ sortOrder: 1, name: 1 })
    .skip((page - 1) * limit)
    .limit(limit)
    .toArray();

  // Aggregate active product counts per categoryId
  const counts = await db
    .collection("products")
    .aggregate<{ _id: ObjectId; count: number }>([
      { $match: { isActive: { $ne: false } } },
      { $group: { _id: "$categoryId", count: { $sum: 1 } } },
    ])
    .toArray();
  const countMap = new Map(counts.map((c) => [String(c._id), c.count]));

  return {
    items: items.map((cat) => ({
      ...cat,
      productCount: countMap.get(String(cat._id)) || 0,
    })),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getCategoryBySlug(slug: string, activeOnly = true) {
  await ensureCatalogueIndexes();
  const db = await getDb();
  const filter: Record<string, unknown> = { slug };
  if (activeOnly) filter.isActive = { $ne: false };
  const cat = await db.collection<CategoryDoc>("categories").findOne(filter);
  if (!cat) return null;
  const productCount = await db.collection("products").countDocuments({
    categoryId: cat._id,
    isActive: { $ne: false },
  });
  return { ...cat, productCount };
}

export async function listProducts(opts?: {
  categorySlug?: string;
  categoryId?: ObjectId;
  search?: string;
  brand?: string;
  featured?: boolean;
  activeOnly?: boolean;
  page?: number;
  limit?: number;
}) {
  await ensureCatalogueIndexes();
  const db = await getDb();
  const filter: Record<string, unknown> = {};
  if (opts?.activeOnly !== false) filter.isActive = { $ne: false };
  if (opts?.categoryId) filter.categoryId = opts.categoryId;
  if (opts?.categorySlug) filter.categorySlug = opts.categorySlug;
  if (opts?.brand) filter.brand = opts.brand;
  if (opts?.featured) filter.isFeatured = true;
  if (opts?.search) {
    filter.$or = [
      { name: { $regex: opts.search, $options: "i" } },
      { modelCode: { $regex: opts.search, $options: "i" } },
      { brand: { $regex: opts.search, $options: "i" } },
      { description: { $regex: opts.search, $options: "i" } },
    ];
  }

  const page = Math.max(1, opts?.page || 1);
  const limit = Math.max(1, Math.min(100, opts?.limit || 24));
  const total = await db.collection("products").countDocuments(filter);
  const items = await db
    .collection<ProductDoc>("products")
    .find(filter)
    .sort({ sortOrder: 1, name: 1 })
    .skip((page - 1) * limit)
    .limit(limit)
    .toArray();

  return {
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getProductBySlugs(categorySlug: string, productSlug: string) {
  await ensureCatalogueIndexes();
  const db = await getDb();
  const category = await db
    .collection<CategoryDoc>("categories")
    .findOne({ slug: categorySlug, isActive: { $ne: false } });
  if (!category) return null;

  const product = await db.collection<ProductDoc>("products").findOne({
    slug: productSlug,
    $or: [{ categoryId: category._id }, { categorySlug }],
    isActive: { $ne: false },
  });
  if (!product) return null;

  return { category, product };
}

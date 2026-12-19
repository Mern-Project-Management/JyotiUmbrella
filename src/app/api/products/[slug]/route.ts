import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/mongodb";
import { SESSION_COOKIE_NAME } from "../../auth/login/route";
import { isValidSlug, slugify } from "@/lib/slugify";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const db = await getDb();
    const product = await db.collection("products").findOne({ slug });
    if (!product) {
      return NextResponse.json({ success: false, message: "Product not found" }, { status: 404 });
    }
    const category = product.categoryId
      ? await db.collection("categories").findOne({ _id: product.categoryId })
      : null;
    return NextResponse.json({ success: true, data: { ...product, category } });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to fetch product" }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE_NAME);
  if (!session || session.value !== "authenticated") {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { slug } = await context.params;
    const body = await request.json();
    const { _id, createdAt, ...updates } = body;
    void _id;
    void createdAt;

    if (updates.slug) {
      const nextSlug = slugify(String(updates.slug));
      if (!isValidSlug(nextSlug)) {
        return NextResponse.json({ success: false, message: "Invalid slug" }, { status: 400 });
      }
      updates.slug = nextSlug;
    }

    const db = await getDb();
    const res = await db.collection("products").findOneAndUpdate(
      { slug },
      { $set: { ...updates, updatedAt: new Date() } },
      { returnDocument: "after" }
    );
    if (!res) {
      return NextResponse.json({ success: false, message: "Product not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: res, message: "Product updated successfully" });
  } catch (err: unknown) {
    const code = (err as { code?: number })?.code;
    if (code === 11000) {
      return NextResponse.json({ success: false, message: "Product slug or modelCode already exists" }, { status: 409 });
    }
    return NextResponse.json({ success: false, message: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE_NAME);
  if (!session || session.value !== "authenticated") {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { slug } = await context.params;
    const db = await getDb();
    const res = await db.collection("products").deleteOne({ slug });
    if (res.deletedCount === 0) {
      return NextResponse.json({ success: false, message: "Product not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: "Product deleted successfully" });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to delete product" }, { status: 500 });
  }
}

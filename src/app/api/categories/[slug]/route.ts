import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/mongodb";
import { SESSION_COOKIE_NAME } from "../../auth/login/route";
import { getCategoryBySlug } from "@/services/catalogue.service";
import { isReservedSlug, isValidSlug, slugify } from "@/lib/slugify";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const category = await getCategoryBySlug(slug, false);
    if (!category) {
      return NextResponse.json({ success: false, message: "Category not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: category });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to fetch category" }, { status: 500 });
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
      if (!isValidSlug(nextSlug) || isReservedSlug(nextSlug)) {
        return NextResponse.json({ success: false, message: "Invalid or reserved slug" }, { status: 400 });
      }
      updates.slug = nextSlug;
    }

    const db = await getDb();
    const res = await db.collection("categories").findOneAndUpdate(
      { slug },
      { $set: { ...updates, updatedAt: new Date() } },
      { returnDocument: "after" }
    );
    if (!res) {
      return NextResponse.json({ success: false, message: "Category not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: res, message: "Category updated successfully" });
  } catch (err: unknown) {
    const code = (err as { code?: number })?.code;
    if (code === 11000) {
      return NextResponse.json({ success: false, message: "Category slug already exists" }, { status: 409 });
    }
    return NextResponse.json({ success: false, message: "Failed to update category" }, { status: 500 });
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
    const cat = await db.collection("categories").findOne({ slug });
    if (!cat) {
      return NextResponse.json({ success: false, message: "Category not found" }, { status: 404 });
    }

    const productCount = await db.collection("products").countDocuments({ categoryId: cat._id });
    if (productCount > 0) {
      return NextResponse.json(
        {
          success: false,
          message: `Cannot delete category with ${productCount} assigned products. Reassign or deactivate instead.`,
        },
        { status: 409 }
      );
    }

    await db.collection("categories").deleteOne({ _id: cat._id });
    return NextResponse.json({ success: true, message: "Category deleted successfully" });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to delete category" }, { status: 500 });
  }
}

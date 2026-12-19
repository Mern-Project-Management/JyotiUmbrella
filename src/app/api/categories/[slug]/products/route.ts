import { NextResponse } from "next/server";
import { getCategoryBySlug, listProducts } from "@/services/catalogue.service";

export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const category = await getCategoryBySlug(slug, true);
    if (!category) {
      return NextResponse.json({ success: false, message: "Category not found" }, { status: 404 });
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || undefined;
    const brand = searchParams.get("brand") || undefined;
    const page = Number(searchParams.get("page") || 1);
    const limit = Number(searchParams.get("limit") || 24);

    const result = await listProducts({
      categoryId: category._id,
      search,
      brand,
      activeOnly: true,
      page,
      limit,
    });

    return NextResponse.json({
      success: true,
      category,
      data: result.items,
      pagination: result.pagination,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to fetch category products" },
      { status: 500 }
    );
  }
}

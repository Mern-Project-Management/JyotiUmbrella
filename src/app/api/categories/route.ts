import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/mongodb";
import { SESSION_COOKIE_NAME } from "../auth/login/route";
import { ensureCatalogueIndexes, listCategories } from "@/services/catalogue.service";
import { isReservedSlug, isValidSlug, slugify } from "@/lib/slugify";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") || undefined;
    const featured = searchParams.get("featured") === "true" ? true : undefined;
    const search = searchParams.get("search") || undefined;
    const activeOnly = searchParams.get("all") === "true" ? false : true;
    const page = Number(searchParams.get("page") || 1);
    const limit = Number(searchParams.get("limit") || 50);

    const result = await listCategories({ type, featured, search, activeOnly, page, limit });
    return NextResponse.json({
      success: true,
      data: result.items,
      pagination: result.pagination,
    });
  } catch (err) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch categories", details: String(err) },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE_NAME);
  if (!session || session.value !== "authenticated") {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureCatalogueIndexes();
    const body = await request.json();
    const name = String(body.name || "").trim();
    if (!name) {
      return NextResponse.json({ success: false, message: "Category name is required" }, { status: 400 });
    }

    const slug = slugify(body.slug ? String(body.slug) : name);
    if (!isValidSlug(slug)) {
      return NextResponse.json({ success: false, message: "Invalid slug format" }, { status: 400 });
    }
    if (isReservedSlug(slug)) {
      return NextResponse.json({ success: false, message: `Slug "${slug}" is reserved` }, { status: 409 });
    }

    const db = await getDb();
    const now = new Date();
    const doc = {
      ...body,
      name,
      slug,
      type: String(body.type || "Performance"),
      sortOrder: Number(body.sortOrder ?? 0),
      isActive: body.isActive !== false,
      isFeatured: Boolean(body.isFeatured),
      showInNavbar: body.showInNavbar !== false,
      navbarSortOrder: Number(body.navbarSortOrder ?? 0),
      createdAt: now,
      updatedAt: now,
    };

    const result = await db.collection("categories").insertOne(doc);
    return NextResponse.json(
      { success: true, data: { ...doc, _id: result.insertedId }, message: "Category created successfully" },
      { status: 201 }
    );
  } catch (err: unknown) {
    const code = (err as { code?: number })?.code;
    if (code === 11000) {
      return NextResponse.json({ success: false, message: "Category slug already exists" }, { status: 409 });
    }
    return NextResponse.json({ success: false, message: "Failed to create category" }, { status: 500 });
  }
}

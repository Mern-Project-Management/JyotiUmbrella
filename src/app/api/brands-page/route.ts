import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/mongodb";
import { SESSION_COOKIE_NAME } from "@/lib/auth";
import {
  DEFAULT_BRANDS_PAGE_CONTENT,
  type BrandsPageContent,
} from "@/lib/brands-page";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = await getDb();
    const doc = await db
      .collection("brands_page_content")
      .findOne({ key: "main" });

    if (!doc) {
      return NextResponse.json({
        success: true,
        data: DEFAULT_BRANDS_PAGE_CONTENT,
      });
    }

    return NextResponse.json({
      success: true,
      data: { ...DEFAULT_BRANDS_PAGE_CONTENT, ...doc },
    });
  } catch (err) {
    return NextResponse.json(
      { success: false, message: String(err) },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE_NAME);
  if (!session || session.value !== "authenticated") {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const db = await getDb();
    const now = new Date();
    const { _id, key, ...updates } = body;
    void _id;
    void key;

    await db.collection("brands_page_content").updateOne(
      { key: "main" },
      {
        $set: { ...updates, key: "main", updatedAt: now },
        $setOnInsert: { createdAt: now },
      },
      { upsert: true }
    );

    const updated = await db
      .collection("brands_page_content")
      .findOne({ key: "main" });

    return NextResponse.json({ success: true, data: updated });
  } catch (err) {
    return NextResponse.json(
      { success: false, message: String(err) },
      { status: 500 }
    );
  }
}

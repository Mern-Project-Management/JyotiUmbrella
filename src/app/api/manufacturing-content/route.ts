import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/mongodb";
import defaultManufacturingContent from "@/data/manufacturingContent.json";
import { SESSION_COOKIE_NAME } from "../auth/login/route";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = await getDb();
    const doc = await db
      .collection("manufacturing_content")
      .findOne({ _id: "main" as unknown as never });
    if (!doc) {
      return NextResponse.json(defaultManufacturingContent);
    }
    const { _id, ...rest } = doc;
    void _id;
    return NextResponse.json({
      ...defaultManufacturingContent,
      ...rest,
    });
  } catch {
    return NextResponse.json(defaultManufacturingContent);
  }
}

export async function PUT(request: Request) {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE_NAME);
  if (!session || session.value !== "authenticated") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const db = await getDb();
    const { _id, updatedAt, ...cleanBody } = body;
    void _id;
    void updatedAt;
    await db.collection("manufacturing_content").updateOne(
      { _id: "main" as unknown as never },
      { $set: { ...cleanBody, updatedAt: new Date() } },
      { upsert: true }
    );
    return NextResponse.json({ success: true, data: cleanBody });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to update manufacturing content", details: String(err) },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/mongodb";
import { SESSION_COOKIE_NAME } from "@/lib/auth";
import { DEFAULT_LOCATIONS } from "@/lib/locations";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = await getDb();
    const doc = await db.collection("locations").findOne({ _id: "main" as unknown as never });
    if (!doc || !Array.isArray(doc.items)) {
      return NextResponse.json(DEFAULT_LOCATIONS);
    }
    return NextResponse.json(doc.items);
  } catch {
    return NextResponse.json(DEFAULT_LOCATIONS);
  }
}

export async function PUT(request: Request) {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE_NAME);
  if (!session || session.value !== "authenticated") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const items = await request.json();
    const db = await getDb();
    await db.collection("locations").updateOne(
      { _id: "main" as unknown as never },
      { $set: { items, updatedAt: new Date() } },
      { upsert: true }
    );
    return NextResponse.json({ success: true, items });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to save locations", details: String(err) },
      { status: 500 }
    );
  }
}

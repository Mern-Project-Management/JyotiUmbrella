import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/mongodb";
import defaultAboutContent from "@/data/aboutContent.json";
import { SESSION_COOKIE_NAME } from "../auth/login/route";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = await getDb();
    const doc = await db.collection("about_content").findOne({ _id: "main" as unknown as never });
    if (!doc) {
      return NextResponse.json(defaultAboutContent);
    }
    const { _id, ...rest } = doc;
    void _id;
    return NextResponse.json(rest);
  } catch {
    return NextResponse.json(defaultAboutContent);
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
    const { _id, ...safeBody } = body;
    void _id;
    const db = await getDb();
    await db.collection("about_content").updateOne(
      { _id: "main" as unknown as never },
      { $set: { ...safeBody, updatedAt: new Date() } },
      { upsert: true }
    );
    return NextResponse.json({ success: true, data: safeBody });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to save about content", details: String(err) },
      { status: 500 }
    );
  }
}

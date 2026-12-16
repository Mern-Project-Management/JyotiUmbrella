import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/mongodb";
import defaultHomeContent from "@/data/homeContent.json";
import { SESSION_COOKIE_NAME } from "../auth/login/route";

export async function GET() {
  try {
    const db = await getDb();
    const doc = await db.collection("home_content").findOne({ _id: "main" as unknown as never });
    if (!doc) {
      return NextResponse.json(defaultHomeContent);
    }
    const { _id, ...rest } = doc;
    void _id;
    return NextResponse.json(rest);
  } catch {
    return NextResponse.json(defaultHomeContent);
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
    await db.collection("home_content").updateOne(
      { _id: "main" as unknown as never },
      { $set: { ...body, updatedAt: new Date() } },
      { upsert: true }
    );
    return NextResponse.json({ success: true, data: body });
  } catch {
    return NextResponse.json(
      { error: "Failed to save home content to MongoDB" },
      { status: 500 }
    );
  }
}

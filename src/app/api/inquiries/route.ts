import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";
import { SESSION_COOKIE_NAME } from "../auth/login/route";

export const dynamic = "force-dynamic";

export async function GET() {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE_NAME);
  if (!session || session.value !== "authenticated") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const db = await getDb();
    const list = await db
      .collection("inquiries")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();
    return NextResponse.json(
      list.map((d) => ({ ...d, _id: String(d._id) }))
    );
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to load inquiries", details: String(err) },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const db = await getDb();
    const doc = {
      name: String(body?.name || "").trim(),
      email: String(body?.email || "").trim(),
      phone: String(body?.phone || "").trim(),
      message: String(body?.message || "").trim(),
      source: String(body?.source || "Website").trim(),
      createdAt: new Date(),
    };
    const res = await db.collection("inquiries").insertOne(doc);
    return NextResponse.json({ success: true, id: String(res.insertedId) });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to submit inquiry", details: String(err) },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE_NAME);
  if (!session || session.value !== "authenticated") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }
    const db = await getDb();
    await db.collection("inquiries").deleteOne({ _id: new ObjectId(id) });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to delete inquiry", details: String(err) },
      { status: 500 }
    );
  }
}

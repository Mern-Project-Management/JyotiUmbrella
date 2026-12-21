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
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }
  try {
    const db = await getDb();
    const items = await db.collection("product_inquiries").find({}).sort({ createdAt: -1 }).toArray();
    return NextResponse.json({ success: true, data: items });
  } catch (err) {
    return NextResponse.json({ success: false, message: String(err) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    if (!name || (!email && !phone)) {
      return NextResponse.json(
        { success: false, message: "Name and either email or phone are required." },
        { status: 400 }
      );
    }

    const db = await getDb();
    const now = new Date();
    const doc = {
      name,
      email,
      phone,
      company: String(body.company || "").trim(),
      quantity: String(body.quantity || "").trim(),
      message: String(body.message || "").trim(),
      productName: String(body.productName || "").trim(),
      productSlug: String(body.productSlug || "").trim(),
      modelCode: String(body.modelCode || "").trim(),
      categoryName: String(body.categoryName || "").trim(),
      sourcePath: String(body.sourcePath || "").trim(),
      status: "New",
      createdAt: now,
      updatedAt: now,
    };

    const res = await db.collection("product_inquiries").insertOne(doc);
    return NextResponse.json({ success: true, data: { ...doc, _id: res.insertedId } }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ success: false, message: String(err) }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE_NAME);
  if (!session || session.value !== "authenticated") {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const { _id, status } = body;
    if (!_id) return NextResponse.json({ success: false, message: "Missing _id" }, { status: 400 });
    const db = await getDb();
    await db.collection("product_inquiries").updateOne(
      { _id: new ObjectId(String(_id)) },
      { $set: { status: String(status || "New"), updatedAt: new Date() } }
    );
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ success: false, message: String(err) }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE_NAME);
  if (!session || session.value !== "authenticated") {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ success: false, message: "Missing id" }, { status: 400 });
    const db = await getDb();
    await db.collection("product_inquiries").deleteOne({ _id: new ObjectId(id) });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ success: false, message: String(err) }, { status: 500 });
  }
}

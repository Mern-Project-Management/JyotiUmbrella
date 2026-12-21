import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";
import { SESSION_COOKIE_NAME } from "../auth/login/route";
import { slugify } from "@/lib/slugify";

export const dynamic = "force-dynamic";

const DEFAULT_BRANDS = [
  {
    title: "ESERIES",
    slug: "eseries",
    image: "",
    imageTitle: "ESERIES Umbrellas",
    altText: "ESERIES Umbrella Brand",
    isActive: true,
    seo: { metaTitle: "ESERIES Umbrellas | Jyoti Umbrella", metaDescription: "Explore ESERIES gents and ladies umbrellas." },
  },
  {
    title: "ARYA BY VEVEY",
    slug: "arya-by-vevey",
    image: "",
    imageTitle: "ARYA BY VEVEY Umbrellas",
    altText: "ARYA BY VEVEY Umbrella Brand",
    isActive: true,
    seo: { metaTitle: "ARYA BY VEVEY | Jyoti Umbrella", metaDescription: "Explore ARYA BY VEVEY Hercules umbrellas." },
  },
  {
    title: "KIDRELLA",
    slug: "kidrella",
    image: "",
    imageTitle: "KIDRELLA Kids Umbrellas",
    altText: "KIDRELLA Kids Umbrella Brand",
    isActive: true,
    seo: { metaTitle: "KIDRELLA | Jyoti Umbrella", metaDescription: "Kids umbrella collection by Jyoti Umbrella." },
  },
];

export async function GET() {
  try {
    const db = await getDb();
    const col = db.collection("brands");
    let items = await col.find({}).sort({ title: 1, _id: 1 }).toArray();
    if (items.length === 0) {
      const now = new Date();
      await col.bulkWrite(
        DEFAULT_BRANDS.map((b) => ({
          updateOne: {
            filter: { slug: b.slug },
            update: { $setOnInsert: { ...b, createdAt: now, updatedAt: now } },
            upsert: true,
          },
        }))
      );
      items = await col.find({}).sort({ title: 1, _id: 1 }).toArray();
    }

    // Remove any duplicate brand documents (e.g. from concurrent initial seeds)
    const seen = new Set<string>();
    const duplicateIds: ObjectId[] = [];
    const uniqueItems = [];
    for (const item of items) {
      const key = String(item.slug || item.title || "").toLowerCase();
      if (seen.has(key)) {
        if (item._id) duplicateIds.push(item._id);
      } else {
        seen.add(key);
        uniqueItems.push(item);
      }
    }
    if (duplicateIds.length > 0) {
      await col.deleteMany({ _id: { $in: duplicateIds } });
    }

    return NextResponse.json({ success: true, data: uniqueItems });
  } catch (err) {
    return NextResponse.json({ success: false, message: String(err) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE_NAME);
  if (!session || session.value !== "authenticated") {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const title = String(body.title || "").trim();
    if (!title) return NextResponse.json({ success: false, message: "Brand title is required" }, { status: 400 });
    const slug = slugify(body.slug || title);
    const db = await getDb();
    const now = new Date();
    const doc = { ...body, title, slug, isActive: body.isActive !== false, createdAt: now, updatedAt: now };
    const res = await db.collection("brands").insertOne(doc);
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
    const { _id, createdAt, ...updates } = body;
    if (!_id) return NextResponse.json({ success: false, message: "Missing _id" }, { status: 400 });
    void createdAt;
    if (updates.title && !updates.slug) updates.slug = slugify(updates.title);
    const db = await getDb();
    const res = await db.collection("brands").findOneAndUpdate(
      { _id: new ObjectId(_id) },
      { $set: { ...updates, updatedAt: new Date() } },
      { returnDocument: "after" }
    );
    return NextResponse.json({ success: true, data: res });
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
    await db.collection("brands").deleteOne({ _id: new ObjectId(id) });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ success: false, message: String(err) }, { status: 500 });
  }
}

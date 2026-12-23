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
    name: "E·Series",
    slug: "eseries",
    logo: "/images/brands/eseries.png",
    image: "/images/brands/eseries.png",
    imageTitle: "E·Series Umbrellas",
    altText: "E·Series Umbrella Brand",
    tagline: "Everyday versatility",
    shortDescription:
      "Contemporary umbrella designs for everyday protection, practicality and modern lifestyles.",
    fullDescription:
      "Engineered for modern daily commutes and unpredictable weather, E·Series brings together reliable auto-open mechanisms, durable frames, and clean contemporary silhouettes.",
    heroImage: "/images/brands/eseries.png",
    showcaseImage: "/images/brands/eseries.png",
    mobileImage: "/images/brands/eseries.png",
    optionalModelUrl: "/models/aether-umbrella.glb",
    backgroundTheme: "dark",
    accentColor: "#e4e4e7",
    highlights: [
      "Contemporary everyday protection",
      "Practical auto-open mechanisms",
      "Balanced ergonomics for modern lifestyles",
    ],
    displayOrder: 1,
    isActive: true,
    seoTitle: "E·Series Umbrellas | Jyoti Umbrella",
    seoDescription: "Explore E·Series gents and ladies umbrellas.",
    seo: {
      metaTitle: "E·Series Umbrellas | Jyoti Umbrella",
      metaDescription: "Explore E·Series gents and ladies umbrellas.",
    },
  },
  {
    title: "KIDRELLA",
    name: "Kidrella",
    slug: "kidrella",
    logo: "/images/brands/kidrella.png",
    image: "/images/brands/kidrella.png",
    imageTitle: "Kidrella Kids Umbrellas",
    altText: "Kidrella Kids Umbrella Brand",
    tagline: "Playful expression",
    shortDescription:
      "A playful umbrella identity celebrating colorful designs and cheerful rainy-day experiences.",
    fullDescription:
      "Designed to bring joy to every rainy day, Kidrella pairs vibrant, cheerful canopies with thoughtful proportions crafted for younger users.",
    heroImage: "/images/brands/kidrella.png",
    showcaseImage: "/images/brands/kidrella.png",
    mobileImage: "/images/brands/kidrella.png",
    optionalModelUrl: "",
    backgroundTheme: "light",
    accentColor: "#ed2690",
    highlights: [
      "Vibrant, cheerful canopy designs",
      "Playful rainy-day expression",
      "Thoughtful everyday usability",
    ],
    displayOrder: 2,
    isActive: true,
    seoTitle: "Kidrella | Jyoti Umbrella",
    seoDescription: "Kids umbrella collection by Jyoti Umbrella.",
    seo: {
      metaTitle: "Kidrella | Jyoti Umbrella",
      metaDescription: "Kids umbrella collection by Jyoti Umbrella.",
    },
  },
  {
    title: "ARYA BY VEVEY",
    name: "Vevey",
    slug: "arya-by-vevey",
    logo: "/images/brands/vevey.png",
    image: "/images/brands/vevey.png",
    imageTitle: "Vevey Umbrellas",
    altText: "Vevey Umbrella Brand",
    tagline: "Refined styling",
    shortDescription:
      "A refined umbrella collection emphasizing contemporary styling, elegant details and distinctive design.",
    fullDescription:
      "Vevey represents understated luxury and architectural poise—featuring rich canopy textures, metallic accents, and poised silhouettes for discerning tastes.",
    heroImage: "/images/brands/vevey.png",
    showcaseImage: "/images/brands/vevey.png",
    mobileImage: "/images/brands/vevey.png",
    optionalModelUrl: "/models/aether-umbrella.glb",
    backgroundTheme: "charcoal",
    accentColor: "#d4d4d8",
    highlights: [
      "Contemporary luxury styling",
      "Refined handle and frame details",
      "Distinctive, poised silhouettes",
    ],
    displayOrder: 3,
    isActive: true,
    seoTitle: "Vevey | Jyoti Umbrella",
    seoDescription: "Explore Vevey and Arya by Vevey umbrellas.",
    seo: {
      metaTitle: "Vevey | Jyoti Umbrella",
      metaDescription: "Explore Vevey and Arya by Vevey umbrellas.",
    },
  },
];

export async function GET() {
  try {
    const db = await getDb();
    const col = db.collection("brands");
    let items = await col.find({}).sort({ displayOrder: 1, title: 1, _id: 1 }).toArray();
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
      items = await col.find({}).sort({ displayOrder: 1, title: 1, _id: 1 }).toArray();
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

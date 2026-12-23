import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/mongodb";
import defaultHomeContent from "@/data/homeContent.json";
import { SESSION_COOKIE_NAME } from "../auth/login/route";

export const dynamic = "force-dynamic";

const DEFAULT_BRAND_BULLETS: Record<string, string[]> = {
  eseries: [
    "Premium umbrella collection with elegant and timeless designs.",
    "Stylish umbrellas for everyday use and special occasions.",
    "Focus on durability, quality materials, and reliable performance.",
    "Designed for comfort, convenience, and long-lasting use.",
    "Combines modern aesthetics with practical functionality.",
  ],
  "arya-by-vevey": [
    "Fashion-focused umbrella collection with contemporary designs.",
    "Combines elegance, creativity, and everyday practicality.",
    "Designed for customers who appreciate style and quality.",
    "Features attractive colours, patterns, and modern designs.",
    "Brings fashion and functionality together.",
  ],
  kidrella: [
    "Specially curated umbrella collection for kids.",
    "Fun, colourful, and playful designs.",
    "Focuses on lightweight construction and easy handling.",
    "Designed to make rainy days more enjoyable.",
    "Combines child-friendly styling with everyday practicality.",
  ],
};

function withBrandBullets(data: Record<string, unknown>) {
  const ourBrands = data.ourBrands as { brands?: Array<{ name?: string; bullets?: string[] }> } | undefined;
  if (ourBrands?.brands) {
    ourBrands.brands = ourBrands.brands.map((b) => {
      if (Array.isArray(b.bullets) && b.bullets.length > 0) return b;
      const n = (b.name || "").toLowerCase();
      const key = n.includes("vevey") ? "arya-by-vevey" : n.includes("kidrella") ? "kidrella" : n.includes("eseries") ? "eseries" : "";
      return key ? { ...b, bullets: DEFAULT_BRAND_BULLETS[key] } : b;
    });
  }
  return data;
}

export async function GET() {
  try {
    const db = await getDb();
    const doc = await db.collection("home_content").findOne({ _id: "main" as unknown as never });
    if (!doc) {
      return NextResponse.json(withBrandBullets(structuredClone(defaultHomeContent) as Record<string, unknown>));
    }
    const { _id, ...rest } = doc;
    void _id;
    return NextResponse.json(withBrandBullets(rest as Record<string, unknown>));
  } catch {
    return NextResponse.json(withBrandBullets(structuredClone(defaultHomeContent) as Record<string, unknown>));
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
    await db.collection("home_content").updateOne(
      { _id: "main" as unknown as never },
      { $set: { ...safeBody, updatedAt: new Date() } },
      { upsert: true }
    );
    return NextResponse.json({ success: true, data: safeBody });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to save home content to MongoDB", details: String(err) },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { ALL_PRODUCTS } from "@/data/productsData";
import defaultHomeContent from "@/data/homeContent.json";
import defaultAboutContent from "@/data/aboutContent.json";
import defaultManufacturingContent from "@/data/manufacturingContent.json";
import defaultCorporateContent from "@/data/corporateContent.json";
import { DEFAULT_LOCATIONS } from "../locations/route";

export async function POST() {
  try {
    const db = await getDb();

    // Seed products — upsert by slug so manually-edited fields are preserved.
    // Only sets fields that don't already exist (uses $setOnInsert for most,
    // but always patches seo so existing docs without it get it filled in).
    if (ALL_PRODUCTS.length > 0) {
      const bulkOps = ALL_PRODUCTS.map((p) => ({
        updateOne: {
          filter: { slug: p.slug },
          update: {
            $setOnInsert: { ...p, seededAt: new Date() },
            $set: { seo: p.seo },           // always patch seo onto existing docs
          },
          upsert: true,
        },
      }));
      await db.collection("products").bulkWrite(bulkOps, { ordered: false });
    }

    // Seed home_content
    await db.collection("home_content").updateOne(
      { _id: "main" as unknown as never },
      { $set: { ...defaultHomeContent, updatedAt: new Date() } },
      { upsert: true }
    );

    // Seed about_content
    await db.collection("about_content").updateOne(
      { _id: "main" as unknown as never },
      { $set: { ...defaultAboutContent, updatedAt: new Date() } },
      { upsert: true }
    );

    // Seed locations
    await db.collection("locations").updateOne(
      { _id: "main" as unknown as never },
      { $set: { items: DEFAULT_LOCATIONS, updatedAt: new Date() } },
      { upsert: true }
    );

    // Seed manufacturing_content
    await db.collection("manufacturing_content").updateOne(
      { _id: "main" as unknown as never },
      { $set: { ...defaultManufacturingContent, updatedAt: new Date() } },
      { upsert: true }
    );

    // Seed corporate_content
    await db.collection("corporate_content").updateOne(
      { _id: "main" as unknown as never },
      { $set: { ...defaultCorporateContent, updatedAt: new Date() } },
      { upsert: true }
    );

    return NextResponse.json({
      success: true,
      seededProducts: ALL_PRODUCTS.length,
      seededHomeContent: true,
      seededAboutContent: true,
      seededLocations: DEFAULT_LOCATIONS.length,
      seededManufacturingContent: true,
      seededCorporateContent: true,
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Seed failed", details: String(err) },
      { status: 500 }
    );
  }
}

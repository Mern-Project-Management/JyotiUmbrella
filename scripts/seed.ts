import { MongoClient } from "mongodb";
import fs from "fs";
import path from "path";
import { SEED_CATEGORIES } from "../src/seeds/categories";
import { ALL_PRODUCTS } from "../src/data/productsData";
import { slugify } from "../src/lib/slugify";

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) process.env[key] = val;
  }
}

async function main() {
  loadEnvLocal();
  const args = new Set(process.argv.slice(2));
  const dryRun = args.has("--dry-run");
  const categoriesOnly = args.has("--categories-only");
  const productsOnly = args.has("--products-only");
  const overwrite = args.has("--overwrite");
  const clean = args.has("--clean");

  const uri = process.env.MONGODB_URI;
  const dbName = process.env.MONGODB_DB || "jyotiumbrella";
  if (!uri) {
    console.error("ERROR: MONGODB_URI is not defined.");
    process.exit(1);
  }

  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db(dbName);

  try {
    await db.collection("categories").createIndex({ slug: 1 }, { unique: true });
    await db.collection("products").createIndex({ slug: 1 }, { unique: true });
    await db.collection("products").createIndex({ modelCode: 1 }, { unique: true, sparse: true });

    let catCreated = 0;
    let catUpdated = 0;
    let catSkipped = 0;

    if (!productsOnly) {
      if (clean && !dryRun) {
        const keepSlugs = SEED_CATEGORIES.map((c) => c.slug);
        const del = await db.collection("categories").deleteMany({ slug: { $nin: keepSlugs } });
        console.log(`Removed old categories: ${del.deletedCount}`);
      }
      for (const cat of SEED_CATEGORIES) {
        const existing = await db.collection("categories").findOne({ slug: cat.slug });
        if (dryRun) {
          if (existing) catSkipped++;
          else catCreated++;
          continue;
        }
        const now = new Date();
        if (!existing) {
          await db.collection("categories").insertOne({ ...cat, createdAt: now, updatedAt: now });
          catCreated++;
        } else if (overwrite) {
          await db.collection("categories").updateOne(
            { _id: existing._id },
            { $set: { ...cat, updatedAt: now } }
          );
          catUpdated++;
        } else {
          catSkipped++;
        }
      }
      console.log(`Categories -> created: ${catCreated}, updated: ${catUpdated}, skipped: ${catSkipped}`);
    }

    let prodCreated = 0;
    let prodUpdated = 0;
    let prodSkipped = 0;

    if (!categoriesOnly) {
      const cats = await db.collection("categories").find({}).toArray();
      const catBySlug = new Map(cats.map((c) => [c.slug, c]));
      const defaultCat = catBySlug.get("gents") || cats[0];

      // Build srNo -> image paths map from public/products/PICTURES
      const picturesRoot = path.resolve(process.cwd(), "public", "products", "PICTURES");
      const srNoImages = new Map<string, string[]>();
      if (fs.existsSync(picturesRoot)) {
        for (const folder of fs.readdirSync(picturesRoot)) {
          const match = folder.match(/^(\d+)\b/);
          if (!match) continue;
          const sr = match[1];
          const folderPath = path.join(picturesRoot, folder);
          if (!fs.statSync(folderPath).isDirectory()) continue;
          const files = fs
            .readdirSync(folderPath)
            .filter((f) => /\.(png|jpg|jpeg|webp)$/i.test(f))
            .map((f) => `/products/PICTURES/${folder}/${f}`);
          if (files.length > 0) srNoImages.set(sr, files);
        }
      }

      for (let i = 0; i < ALL_PRODUCTS.length; i++) {
        const p = ALL_PRODUCTS[i] as unknown as Record<string, unknown>;
        const modelCode = String(p.srNo || p.modelCode || p.id || `JU-${i + 1}`);
        const name = String(p.name || modelCode);
        const slug = slugify(String(p.slug || `${name}-${modelCode}`));
        const existing = await db.collection("products").findOne({ $or: [{ modelCode }, { slug }] });
        const rawCat = String(p.category || "").toUpperCase();
        const resolvedCatSlug =
          rawCat === "GENTS"
            ? "gents"
            : rawCat === "LADIES"
            ? "ladies"
            : String(p.categorySlug || "gents");
        const targetCat = catBySlug.get(resolvedCatSlug) || defaultCat;

        if (dryRun) {
          if (existing) prodSkipped++;
          else prodCreated++;
          continue;
        }

        const imgs = srNoImages.get(String(p.srNo || i + 1)) || [];
        const now = new Date();
        const doc = {
          ...p,
          name,
          slug,
          modelCode,
          categoryId: targetCat?._id,
          categorySlug: targetCat?.slug || resolvedCatSlug,
          brand: String(p.brand || "ESERIES"),
          shortDescription: String(p.description || ""),
          primaryImage: imgs[0] || "",
          thumbnail: imgs[0] || "",
          gallery: imgs.map((url, gIdx) => ({ url, alt: name, sortOrder: gIdx + 1 })),
          specifications: {
            foldedLength: String(p.size || ""),
            arcSpan: String(p.spec || ""),
            mechanism: String(p.operation || ""),
            canopyMaterial: String(p.fabric || ""),
            ribCount: String(p.usp || ""),
          },
          isActive: p.isActive !== false,
          isFeatured: Boolean(p.isFeatured),
          isBestseller: Boolean(p.isBestseller),
          sortOrder: Number(p.sortOrder ?? i + 1),
          updatedAt: now,
        };

        if (!existing) {
          await db.collection("products").insertOne({ ...doc, createdAt: now });
          prodCreated++;
        } else if (overwrite) {
          await db.collection("products").updateOne({ _id: existing._id }, { $set: doc });
          prodUpdated++;
        } else {
          prodSkipped++;
        }
      }
      console.log(`Products -> created: ${prodCreated}, updated: ${prodUpdated}, skipped: ${prodSkipped}`);
    }

    if (dryRun) console.log("Dry-run completed (no database writes performed).");
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});

import { MongoClient, Db } from "mongodb";

const uri = process.env.MONGODB_URI || "";
const dbName = process.env.MONGODB_DB || "jyotiumbrella";

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

function createClientPromise(): Promise<MongoClient> {
  if (!uri) {
    throw new Error("Please define MONGODB_URI in .env.local");
  }
  const client = new MongoClient(uri);
  return client.connect().catch((err) => {
    global._mongoClientPromise = undefined;
    throw err;
  });
}

export async function getDb(): Promise<Db> {
  if (process.env.NODE_ENV === "development") {
    if (!global._mongoClientPromise) {
      global._mongoClientPromise = createClientPromise();
    }
    const client = await global._mongoClientPromise;
    return client.db(dbName);
  }
  const client = await createClientPromise();
  return client.db(dbName);
}

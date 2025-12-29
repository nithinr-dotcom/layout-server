import { MongoClient, Db } from "mongodb";

let client: MongoClient | null = null;
let db: Db | null = null;

export const connectDB = async (): Promise<void> => {
  try {
    const mongoUri = process.env.MONGO_DB;
    if (!mongoUri) {
      throw new Error("MONGODB_URI is not defined in environment variables");
    }

    client = new MongoClient(mongoUri);
    await client.connect();

    const dbName = process.env.DB_NAME || "mydb";
    db = client.db(dbName);

    console.log("✅ Successfully connected to MongoDB");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    throw error;
  }
};

export const disconnectDB = async (): Promise<void> => {
  try {
    if (client) {
      await client.close();
      client = null;
      db = null;
      console.log("✅ MongoDB connection closed");
    }
  } catch (error) {
    console.error("❌ Error closing MongoDB connection:", error);
    throw error;
  }
};

export const getDB = (): Db => {
  if (!db) {
    throw new Error("Database not connected. Call connectDB() first.");
  }
  return db;
};

export const getClient = (): MongoClient => {
  if (!client) {
    throw new Error("Database client not connected. Call connectDB() first.");
  }
  return client;
};

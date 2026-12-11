import dns from "node:dns";
import dnsPromises from "node:dns/promises";
import mongoose from "mongoose";
import env from "./env.js";

const configureMongoDnsFallback = async (): Promise<void> => {
  if (!env.DATABASE_URL.startsWith("mongodb+srv://")) return;

  try {
    const url = new URL(env.DATABASE_URL);
    await dnsPromises.resolveSrv(`_mongodb._tcp.${url.hostname}`);
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "ECONNREFUSED"
    ) {
      dns.setServers(["1.1.1.1", "8.8.8.8"]);
      console.warn("Default DNS failed for MongoDB; retrying with public DNS.");
    } else {
      throw error;
    }
  }
};

const connectDB = async (): Promise<void> => {
  try {
    await configureMongoDnsFallback();
    await mongoose.connect(env.DATABASE_URL);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    throw error;
  }
};
export default connectDB;

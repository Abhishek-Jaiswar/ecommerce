import mongoose from "mongoose";
import { Env } from "./env.config.js";

const MONGODB_URI = Env.DATABASE_URL;
if (!MONGODB_URI) {
  throw new Error("Mongodb connection url is requried");
}

export const connectToDb = async () => {
  try {
    const connection = await mongoose.connect(MONGODB_URI);
    console.log("Database is connected: ", connection.connection.host);
  } catch (error) {
    console.log("Failed to connect database");
    process.exit(1);
  }
};

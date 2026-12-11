import mongoose from "mongoose";
import { env } from "./env.js";

let isConnected = false;

export const connectDatabase = async () => {
  if (!env.mongodbUri) {
    return false;
  }

  try {
    await mongoose.connect(env.mongodbUri, {
      serverSelectionTimeoutMS: 4000,
    });
    isConnected = true;
    return true;
  } catch (error) {
    isConnected = false;
    console.warn("MongoDB connection unavailable:", error.message);
    return false;
  }
};

export const isDatabaseConnected = () => isConnected && mongoose.connection.readyState === 1;

import mongoose from "mongoose";

export const db_connect = async (uri) => {
  try {
    const connection = await mongoose.connect(uri);
    console.log("MongoDb connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error);
  }
};

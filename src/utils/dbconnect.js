import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || process.env.MONGODB_URL;
const DB_NAME = process.env.DB_NAME;

if (!MONGODB_URI) {
  throw new Error(
    "Please define the MONGODB_URI environment variable in your deployment environment or .env.local"
  );
}

const dbConnect = async () => {
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  return mongoose
    .connect(MONGODB_URI, {
      ...(DB_NAME ? { dbName: DB_NAME } : {}),
    })
    .then(() => console.log("connected to db"))
    .catch((err) => {
      console.error("MongoDB connection failed:", err);
      throw err;
    });
};

export default dbConnect;

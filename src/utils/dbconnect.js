import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || process.env.MONGODB_URL;
const DB_NAME = process.env.DB_NAME;

if (!MONGODB_URI) {
  throw new Error(
    "Please define the MONGODB_URI environment variable in your deployment environment or .env.local"
  );
}

// Share one in-flight connection across concurrent requests and hot reloads.
const globalForMongoose = globalThis;
if (!globalForMongoose.mongoose) {
  globalForMongoose.mongoose = { connection: null, promise: null };
}
const cached = globalForMongoose.mongoose;

const dbConnect = async () => {
  if (mongoose.connection.readyState === 1) {
    cached.connection = mongoose;
    return mongoose;
  }

  if (mongoose.connection.readyState === 0 && cached.connection) {
    cached.connection = null;
    cached.promise = null;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI, {
        ...(DB_NAME ? { dbName: DB_NAME } : {}),
      })
      .then((connection) => {
        cached.connection = connection;
        return connection;
      })
      .catch((error) => {
        cached.promise = null;
        cached.connection = null;
        console.error("MongoDB connection failed:", error);
        throw error;
      });
  }

  return cached.promise;
};

export default dbConnect;

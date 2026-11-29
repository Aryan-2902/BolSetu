import mongoose from "mongoose";

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn(
      "MONGODB_URI not set — auth routes will fail until you add it to backend/.env"
    );
    return;
  }

  const maxRetries = 10;
  const retryDelayMs = 3000;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      await mongoose.connect(uri);
      console.log("MongoDB connected");
      return;
    } catch (err) {
      console.error(
        `MongoDB connection attempt ${attempt}/${maxRetries} failed:`,
        err.message
      );
      if (attempt === maxRetries) {
        console.error(
          "MongoDB connection failed after all retries — auth routes will not work until this is fixed."
        );
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, retryDelayMs));
    }
  }
}

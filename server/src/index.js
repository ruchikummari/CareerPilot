import "dotenv/config";
import mongoose from "mongoose";
import app from "./app.js";
const required = ["MONGODB_URI", "JWT_SECRET"];
for (const key of required) {
  if (!process.env[key]) {
    console.error(`Missing environment variable: ${key}`);
    process.exit(1);
  }
}
if (process.env.JWT_SECRET.length < 32) {
  console.error("JWT_SECRET must be at least 32 characters.");
  process.exit(1);
}
const port = Number(process.env.PORT) || 5000;
try {
  await mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10000,
  });
  console.log("MongoDB connected");
  const server = app.listen(port, () =>
    console.log(`CareerPilot API running on http://localhost:${port}`),
  );
  async function shutdown() {
    server.close();
    await mongoose.disconnect();
    process.exit(0);
  }
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
} catch (e) {
  console.error("Startup failed:", e.message);
  process.exit(1);
}

import http from "http";
import app from "./app";
import { config } from "./config";
import { connectDB, disconnectDB } from "./lib/database";

const PORT = config.port;

let server: http.Server | null = null;

// Start the server
async function start() {
  try {
    await connectDB();
    server = app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    try {
      await closeHttpServer();
      await disconnectDB();
    } catch {
      // ignore cleanup errors
    }
    process.exit(1);
  }
}

async function closeHttpServer() {
  if (!server) return;
  await new Promise<void>((resolve) => {
    server!.close(() => {
      console.log("🛑 HTTP server closed");
      resolve();
    });
  });
}

start();

import { prisma } from "./prisma";

// Connect to the database
export async function connectDB() {
  try {
    await prisma.$connect();
    console.log("✅ Database connected successfully!");
  } catch (error) {
    console.error("❌ Database connection failed:", error);
    throw error;
  }
}
// Disconnect from the database
export async function disconnectDB() {
  try {
    await prisma.$disconnect();
    console.log("🛑 Database disconnected successfully!");
  } catch (error) {
    console.error("❌ Database disconnection failed:", error);
  }
}

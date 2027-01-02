import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  let database = "disconnected";
  try {
    await prisma.$queryRaw`SELECT 1`;
    database = "connected";
  } catch (err) {
    console.error("Health check DB error:", err);
  }

  return NextResponse.json(
    {
      success: database === "connected",
      message: "The Colour Galaxy API is running.",
      data: {
        status: database === "connected" ? "healthy" : "degraded",
        database,
        timestamp: new Date().toISOString(),
        location: "Pimpri-Chinchwad, Pune, Maharashtra",
        version: "v1",
      },
    },
    { status: database === "connected" ? 200 : 503 }
  );
}

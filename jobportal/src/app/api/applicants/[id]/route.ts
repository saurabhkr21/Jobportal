import prismaClient from "@/services/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  console.log("API: Fetching applicants for Job ID:", id);

  try {
    const applications = await prismaClient.application.findMany({
      where: {
        job_id: id,
      },
      include: {
        job: true,
        user: true,
      },
    });
    console.log(`API: Found ${applications.length} applications for Job ID: ${id}`);
    console.log("API: Applications sample:", JSON.stringify(applications[0], null, 2));

    return NextResponse.json({
      success: true,
      data: applications,
    });
  } catch (err: any) {
    console.error("API Error:", err.message);
    return NextResponse.json({
      success: false,
      message: err.message || "failed",
    });
  }
}

import prismaClient from "@/services/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  console.log("Fetching job details show for ID in routes:", id);
  try {
    const job = await prismaClient.job.findUnique({
      where: {
        id: id,
      },
      include: {
        company: true,
      },
    });

    if (job) {
      const finalData = {
        ...job,
      };
    }

    return NextResponse.json({
      success: true,
      data: job,
    });
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      message: err.message,
    });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const res = await prismaClient.job.delete({
      where: {
        id: id,
      },
    });
    return NextResponse.json({
      success: true,
      data: res,
      message: "Job deleted successfully",
    });
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      message: err.message,
    });
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();

  console.log("Updating job with ID:", id);
  console.log("Update payload:", JSON.stringify(body, null, 2));

  try {
    const res = await prismaClient.job.update({
      where: {
        id: id,
      },
      data: body,
    });
    console.log("Job update result:", res);
    return NextResponse.json({
      success: true,
      message: "Job updated successfully",
    });
  } catch (err: any) {
    console.error("Error updating job:", err);
    return NextResponse.json({
      message: err.message,
    });
  }
}

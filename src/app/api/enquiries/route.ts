import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { enquirySchema, generateReferenceNumber } from "@/lib/validations";
import { sendEmail, generateEnquiryNotificationEmail, generateEnquiryConfirmationEmail } from "@/lib/email";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validation = enquirySchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validation.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = validation.data;

    // Honeypot check - if filled, pretend success but don't store
    if (data.honeypot) {
      return NextResponse.json({ success: true, referenceNumber: "SPAM_BLOCKED" });
    }

    // Generate reference number
    const referenceNumber = generateReferenceNumber();

    // Create enquiry in database
    const enquiry = await prisma.projectEnquiry.create({
      data: {
        referenceNumber,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone || null,
        organisation: data.organisation || null,
        service: data.service || null,
        industry: data.industry || null,
        budgetRange: data.budgetRange || null,
        description: data.description,
        status: "new",
      },
    });

    // Send notification email to admin
    const notificationEmail = generateEnquiryNotificationEmail({
      referenceNumber: enquiry.referenceNumber,
      fullName: enquiry.fullName,
      email: enquiry.email,
      phone: enquiry.phone || undefined,
      organisation: enquiry.organisation || undefined,
      service: enquiry.service || undefined,
      industry: enquiry.industry || undefined,
      budgetRange: enquiry.budgetRange || undefined,
      description: enquiry.description,
    });

    await sendEmail({
      to: process.env.ADMIN_EMAIL || "admin@vervevector.digital",
      ...notificationEmail,
    });

    // Send confirmation email to enquirer
    const confirmationEmail = generateEnquiryConfirmationEmail({
      referenceNumber: enquiry.referenceNumber,
      fullName: enquiry.fullName,
    });

    await sendEmail({
      to: enquiry.email,
      ...confirmationEmail,
    });

    return NextResponse.json({
      success: true,
      referenceNumber: enquiry.referenceNumber,
      message: "Enquiry submitted successfully",
    });
  } catch (error) {
    console.error("Enquiry submission error:", error);
    return NextResponse.json(
      { error: "Failed to submit enquiry. Please try again later." },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const status = searchParams.get("status");
    const search = searchParams.get("search");
    const sortBy = searchParams.get("sortBy") || "createdAt";
    const sortOrder = searchParams.get("sortOrder") || "desc";

    const where: Record<string, unknown> = {};

    if (status && status !== "all") {
      where.status = status;
    }

    if (search) {
      where.OR = [
        { fullName: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
        { organisation: { contains: search, mode: "insensitive" } },
        { referenceNumber: { contains: search, mode: "insensitive" } },
      ];
    }

    const [enquiries, total] = await Promise.all([
      prisma.projectEnquiry.findMany({
        where,
        orderBy: { [sortBy]: sortOrder },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.projectEnquiry.count({ where }),
    ]);

    return NextResponse.json({
      enquiries,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Enquiries fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch enquiries" },
      { status: 500 }
    );
  }
}
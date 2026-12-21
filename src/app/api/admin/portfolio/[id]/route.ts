import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { portfolioProjectSchema } from "@/lib/validations";
import { slugify } from "@/lib/utils";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const project = await prisma.portfolioProject.findUnique({
      where: { id },
    });

    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    return NextResponse.json({ project });
  } catch (error) {
    console.error("Portfolio fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch portfolio project" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();

    const validation = portfolioProjectSchema.partial().safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validation.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = validation.data;

    // Handle slug uniqueness if changed
    if (data.slug) {
      const existing = await prisma.portfolioProject.findUnique({
        where: { slug: data.slug },
      });
      if (existing && existing.id !== id) {
        return NextResponse.json(
          { error: "Slug already in use" },
          { status: 400 }
        );
      }
    } else if (data.title) {
      // Auto-generate slug from title
      let slug = slugify(data.title);
      let counter = 1;
      while (await prisma.portfolioProject.findUnique({ where: { slug } })) {
        slug = `${slugify(data.title)}-${counter}`;
        counter++;
      }
      data.slug = slug;
    }

    // Handle publishedAt
    if (data.publicationStatus === "published") {
      const existing = await prisma.portfolioProject.findUnique({ where: { id } });
      if (existing?.publicationStatus !== "published") {
        data.publishedAt = new Date();
      }
    }

    const project = await prisma.portfolioProject.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
    });

    return NextResponse.json({ success: true, project });
  } catch (error) {
    console.error("Portfolio update error:", error);
    return NextResponse.json(
      { error: "Failed to update portfolio project" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    await prisma.portfolioProject.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Portfolio delete error:", error);
    return NextResponse.json(
      { error: "Failed to delete portfolio project" },
      { status: 500 }
    );
  }
}
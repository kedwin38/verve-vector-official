import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { insightArticleSchema } from "@/lib/validations";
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

    const article = await prisma.insightArticle.findUnique({
      where: { id },
    });

    if (!article) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }

    return NextResponse.json({ article });
  } catch (error) {
    console.error("Insights fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch insight article" },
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

    const validation = insightArticleSchema.partial().safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validation.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = validation.data;

    // Handle slug uniqueness if changed
    if (data.slug) {
      const existing = await prisma.insightArticle.findUnique({
        where: { slug: data.slug },
      });
      if (existing && existing.id !== id) {
        return NextResponse.json(
          { error: "Slug already in use" },
          { status: 400 }
        );
      }
    } else if (data.title) {
      let slug = slugify(data.title);
      let counter = 1;
      while (await prisma.insightArticle.findUnique({ where: { slug } })) {
        slug = `${slugify(data.title)}-${counter}`;
        counter++;
      }
      data.slug = slug;
    }

    // Handle publishedAt
    if (data.publicationStatus === "published") {
      const existing = await prisma.insightArticle.findUnique({ where: { id } });
      if (existing?.publicationStatus !== "published") {
        data.publishedAt = new Date();
      }
    }

    const article = await prisma.insightArticle.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
    });

    return NextResponse.json({ success: true, article });
  } catch (error) {
    console.error("Insights update error:", error);
    return NextResponse.json(
      { error: "Failed to update insight article" },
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

    await prisma.insightArticle.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Insights delete error:", error);
    return NextResponse.json(
      { error: "Failed to delete insight article" },
      { status: 500 }
    );
  }
}
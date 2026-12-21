import { z } from "zod";

export const enquirySchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters").max(100),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional().refine((val) => !val || val.length >= 10, "Phone number must be at least 10 digits"),
  organisation: z.string().max(100).optional(),
  service: z.string().optional(),
  industry: z.string().optional(),
  budgetRange: z.string().optional(),
  description: z.string().min(20, "Description must be at least 20 characters").max(5000),
  honeypot: z.string().optional(), // Spam protection
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export function generateReferenceNumber(): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `VV-${stamp}-${suffix}`;
}

export const adminLoginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export type AdminLoginInput = z.infer<typeof adminLoginSchema>;

export const portfolioProjectSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(200),
  slug: z.string().min(3, "Slug must be at least 3 characters").max(200).regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens"),
  description: z.string().min(20, "Description must be at least 20 characters").max(5000),
  industry: z.string().min(1, "Industry is required"),
  technologies: z.array(z.string()).min(1, "At least one technology is required"),
  images: z.array(z.string().url("Must be a valid URL")).optional(),
  keyCapabilities: z.array(z.string()).optional(),
  category: z.string().min(1, "Category is required"),
  publicationStatus: z.enum(["draft", "published", "archived"]).default("draft"),
});

export type PortfolioProjectInput = z.infer<typeof portfolioProjectSchema>;

export const insightArticleSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters").max(200),
  slug: z.string().min(3, "Slug must be at least 3 characters").max(200).regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens"),
  excerpt: z.string().min(20, "Excerpt must be at least 20 characters").max(500),
  content: z.string().min(100, "Content must be at least 100 characters"),
  category: z.string().min(1, "Category is required"),
  coverImage: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  publicationStatus: z.enum(["draft", "published", "archived"]).default("draft"),
  publishedAt: z.string().datetime().optional().nullable(),
});

export type InsightArticleInput = z.infer<typeof insightArticleSchema>;

export const updateEnquiryStatusSchema = z.object({
  status: z.enum(["new", "contacted", "qualified", "proposal", "negotiating", "won", "lost", "archived"]),
});

export type UpdateEnquiryStatusInput = z.infer<typeof updateEnquiryStatusSchema>;

export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  search: z.string().optional(),
  status: z.string().optional(),
  category: z.string().optional(),
  sortBy: z.string().optional(),
  sortOrder: z.enum(["asc", "desc"]).optional(),
});

export type PaginationInput = z.infer<typeof paginationSchema>;

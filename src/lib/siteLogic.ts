import { z } from "zod";
import {
  INQUIRY_TOPICS,
  PRODUCTS,
  type InquiryTopic,
  type ProductCategory,
  type ProductDefinition,
} from "../data/siteData";

export const inquirySchema = z.object({
  senderName: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(120, "Name is too long."),
  senderEmail: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(180, "Email address is too long."),
  companyName: z.string().trim().max(160, "Business name is too long.").optional().default(""),
  topic: z.enum(INQUIRY_TOPICS).default("Product inquiry"),
  location: z.string().trim().max(160, "Location is too long.").optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please add a little more detail to your message.")
    .max(3000, "Message is too long."),
});

export type InquiryInput = z.input<typeof inquirySchema>;
export type ValidatedInquiry = z.output<typeof inquirySchema>;

export interface FieldErrors {
  senderName?: string;
  senderEmail?: string;
  companyName?: string;
  topic?: string;
  location?: string;
  message?: string;
}

export function getProductBySlug(slug: string | undefined): ProductDefinition | undefined {
  if (!slug) {
    return undefined;
  }
  const normalized = slug.trim().toLowerCase();
  return PRODUCTS.find((product) => product.slug === normalized);
}

export function filterProductsByCategory(
  products: readonly ProductDefinition[],
  category: ProductCategory
): ProductDefinition[] {
  if (category === "all") {
    return [...products];
  }
  return products.filter((product) => product.category === category);
}

export function resolveTopicFromQuery(search: string): InquiryTopic {
  const params = new URLSearchParams(search);
  const productParam = params.get("product")?.trim().toLowerCase();
  if (productParam) {
    const matched = getProductBySlug(productParam);
    if (matched) {
      return matched.name as InquiryTopic;
    }
  }
  const topicParam = params.get("topic")?.trim().toLowerCase();
  if (topicParam) {
    const found = INQUIRY_TOPICS.find((item) => item.toLowerCase() === topicParam);
    if (found) {
      return found;
    }
  }
  return "Product inquiry";
}

export function validateInquiry(input: InquiryInput):
  | { ok: true; data: ValidatedInquiry }
  | { ok: false; fieldErrors: FieldErrors; message: string } {
  const parsed = inquirySchema.safeParse(input);
  if (parsed.success) {
    return { ok: true, data: parsed.data };
  }
  const fieldErrors: FieldErrors = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !(key in fieldErrors)) {
      fieldErrors[key as keyof FieldErrors] = issue.message;
    }
  }
  const firstMessage = parsed.error.issues[0]?.message ?? "Please review the highlighted fields.";
  return { ok: false, fieldErrors, message: firstMessage };
}

export function formatPosCurrency(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return safe.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function calculateCartTotals(
  items: readonly { price: number; qty: number }[],
  discountAmount = 0
): { subtotal: number; discount: number; total: number; itemCount: number } {
  let subtotal = 0;
  let itemCount = 0;
  for (const item of items) {
    const qty = Math.max(0, Math.floor(item.qty));
    const price = Math.max(0, item.price);
    subtotal += price * qty;
    itemCount += qty;
  }
  const discount = Math.min(Math.max(0, discountAmount), subtotal);
  return {
    subtotal: Number(subtotal.toFixed(2)),
    discount: Number(discount.toFixed(2)),
    total: Number((subtotal - discount).toFixed(2)),
    itemCount,
  };
}

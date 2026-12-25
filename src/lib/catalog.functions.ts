import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { createPublicClient, PRODUCT_COLUMNS } from "./catalog.server";

export interface Category {
  id: string;
  slug: string;
  namePt: string;
  nameEn: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  promoPrice: number | null;
  currency: string;
  category: { slug: string; namePt: string; nameEn: string } | null;
}

interface ProductRow {
  id: string;
  slug: string;
  title: string;
  description: string;
  price_amount: number;
  promo_price_amount: number | null;
  currency_code: string;
  categories: { slug: string; name_pt: string; name_en: string } | null;
}

function toProduct(row: ProductRow): Product {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    price: Number(row.price_amount),
    promoPrice: row.promo_price_amount === null ? null : Number(row.promo_price_amount),
    currency: row.currency_code,
    category: row.categories
      ? { slug: row.categories.slug, namePt: row.categories.name_pt, nameEn: row.categories.name_en }
      : null,
  };
}

export const listCategories = createServerFn({ method: "GET" }).handler(async (): Promise<Category[]> => {
  const { data, error } = await createPublicClient()
    .from("categories")
    .select("id, slug, name_pt, name_en")
    .order("sort_order");
  if (error) throw new Error(error.message);
  return (data ?? []).map((row) => ({ id: row.id, slug: row.slug, namePt: row.name_pt, nameEn: row.name_en }));
});

const listSchema = z.object({
  q: z.string().max(80).optional(),
  category: z.string().max(60).optional(),
  limit: z.number().int().min(1).max(48).optional(),
});

export const listProducts = createServerFn({ method: "GET" })
  .inputValidator((data) => listSchema.parse(data))
  .handler(async ({ data }): Promise<Product[]> => {
    const supabase = createPublicClient();
    let query = supabase
      .from("products")
      .select(PRODUCT_COLUMNS)
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .order("id")
      .limit(data.limit ?? 24);
    const term = (data.q ?? "").replace(/[%_,()\\]/g, " ").trim();
    if (term) query = query.ilike("title", `%${term}%`);
    if (data.category) {
      const { data: category, error } = await supabase
        .from("categories")
        .select("id")
        .eq("slug", data.category)
        .maybeSingle();
      if (error) throw new Error(error.message);
      if (!category) return [];
      query = query.eq("category_id", category.id);
    }
    const { data: rows, error } = await query;
    if (error) throw new Error(error.message);
    return (rows ?? []).map((row) => toProduct(row as ProductRow));
  });

export const getProduct = createServerFn({ method: "GET" })
  .inputValidator((data) => z.object({ slug: z.string().min(1).max(160) }).parse(data))
  .handler(async ({ data }): Promise<Product | null> => {
    const { data: row, error } = await createPublicClient()
      .from("products")
      .select(PRODUCT_COLUMNS)
      .eq("status", "published")
      .eq("slug", data.slug)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return row ? toProduct(row as ProductRow) : null;
  });

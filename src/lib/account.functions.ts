import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Account } from "./account";
import { ensureProfile, readAccount, requireApproved } from "./account.server";

export const getMyAccount = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<Account> => {
    const existing = await readAccount(context.supabase, context.userId);
    if (existing) return existing;
    // Accounts that signed in before the sign-in hook ran have no row yet.
    const { getRequest } = await import("@tanstack/react-start/server");
    const { lovable } = await import("@/integrations/lovable.server");
    const request = getRequest();
    const session = request ? await lovable.auth.getClientSession({ request }) : null;
    const user = session?.user.id === context.userId ? session.user : null;
    await ensureProfile({ id: context.userId, email: user?.email, name: user?.name, image: user?.image });
    const created = await readAccount(context.supabase, context.userId);
    if (!created) throw new Error("Account could not be loaded");
    return created;
  });

const profileSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  country: z.string().trim().max(80),
  preferredLanguage: z.enum(["pt", "en"]),
});

export const updateMyProfile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => profileSchema.parse(data))
  .handler(async ({ data, context }) => {
    const { data: rows, error } = await context.supabase
      .from("profiles")
      .update({
        full_name: data.fullName,
        country: data.country === "" ? null : data.country,
        preferred_language: data.preferredLanguage,
        updated_at: new Date().toISOString(),
      })
      .eq("user_id", context.userId)
      .select("user_id");
    if (error) throw new Error(error.message);
    if (!rows || rows.length === 0) throw new Error("Profile not found");
    return { ok: true };
  });

export interface PurchaseItem {
  id: string;
  orderNumber: string;
  purchasedAt: string;
  productTitle: string;
  productSlug: string;
}

export const listMyPurchases = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<PurchaseItem[]> => {
    await requireApproved(context.supabase, context.userId);
    const { data, error } = await context.supabase
      .from("purchases")
      .select("id, order_number, purchased_at, products(title, slug)")
      .eq("user_id", context.userId)
      .order("purchased_at", { ascending: false })
      .order("id")
      .limit(200);
    if (error) throw new Error(error.message);
    return (data ?? []).map((row) => ({
      id: row.id,
      orderNumber: row.order_number,
      purchasedAt: row.purchased_at,
      productTitle: row.products?.title ?? "",
      productSlug: row.products?.slug ?? "",
    }));
  });

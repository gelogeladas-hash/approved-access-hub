import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { AccountStatus } from "./account";
import { requireAdmin } from "./account.server";

const statusSchema = z.enum(["pending", "approved", "rejected", "suspended"]);

export interface AdminAccountRow {
  userId: string;
  email: string | null;
  fullName: string | null;
  country: string | null;
  status: AccountStatus;
  createdAt: string;
  isAdmin: boolean;
}

export const listAccounts = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => z.object({ status: statusSchema }).parse(data))
  .handler(async ({ data, context }): Promise<AdminAccountRow[]> => {
    await requireAdmin(context.supabase, context.userId);
    const { data: rows, error } = await context.supabase
      .from("profiles")
      .select("user_id, email, full_name, country, status, created_at")
      .eq("status", data.status)
      .order("created_at", { ascending: false })
      .order("user_id")
      .limit(200);
    if (error) throw new Error(error.message);
    const ids = (rows ?? []).map((row) => row.user_id);
    const admins = new Set<string>();
    if (ids.length > 0) {
      const { data: roleRows, error: roleError } = await context.supabase
        .from("user_roles")
        .select("user_id")
        .eq("role", "admin")
        .in("user_id", ids);
      if (roleError) throw new Error(roleError.message);
      for (const row of roleRows ?? []) admins.add(row.user_id);
    }
    return (rows ?? []).map((row) => ({
      userId: row.user_id,
      email: row.email,
      fullName: row.full_name,
      country: row.country,
      status: row.status,
      createdAt: row.created_at,
      isAdmin: admins.has(row.user_id),
    }));
  });

export type AccountCounts = Record<AccountStatus, number>;

export const getAccountCounts = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<AccountCounts> => {
    await requireAdmin(context.supabase, context.userId);
    const statuses: AccountStatus[] = ["pending", "approved", "rejected", "suspended"];
    const results = await Promise.all(
      statuses.map((status) =>
        context.supabase.from("profiles").select("user_id", { count: "exact", head: true }).eq("status", status),
      ),
    );
    const counts: AccountCounts = { pending: 0, approved: 0, rejected: 0, suspended: 0 };
    statuses.forEach((status, index) => {
      const result = results[index];
      if (!result) return;
      if (result.error) throw new Error(result.error.message);
      counts[status] = result.count ?? 0;
    });
    return counts;
  });

export const setAccountStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => z.object({ userId: z.string().uuid(), status: statusSchema }).parse(data))
  .handler(async ({ data, context }) => {
    await requireAdmin(context.supabase, context.userId);
    // The database function checks the admin role again and records the audit entry.
    const { error } = await context.supabase.rpc("admin_set_account_status", {
      _target: data.userId,
      _status: data.status,
    });
    if (error) {
      console.error("admin_set_account_status failed", error.message);
      return { ok: false as const, reason: error.message.includes("cannot_change_admin") ? "admin" : "failed" };
    }
    return { ok: true as const };
  });

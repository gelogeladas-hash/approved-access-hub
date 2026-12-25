import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import type { Account, AppRole } from "./account";

type Client = SupabaseClient<Database>;

export interface SignedInUser {
  id: string;
  email?: string | null | undefined;
  name?: string | null | undefined;
  image?: string | null | undefined;
}

/** Creates the pending account row the first time someone signs in. Safe to repeat. */
export async function ensureProfile(user: SignedInUser): Promise<void> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const args = {
    _user_id: user.id,
    _email: user.email ?? null,
    _name: user.name ?? null,
    _avatar: user.image ?? null,
  } as unknown as Database["public"]["Functions"]["ensure_profile"]["Args"];
  const { error } = await supabaseAdmin.rpc("ensure_profile", args);
  if (error) throw new Error(`Could not create the account row: ${error.message}`);
}

export async function readAccount(supabase: Client, userId: string): Promise<Account | null> {
  const [profile, roles] = await Promise.all([
    supabase
      .from("profiles")
      .select("user_id, email, full_name, country, preferred_language, status")
      .eq("user_id", userId)
      .maybeSingle(),
    supabase.from("user_roles").select("role").eq("user_id", userId),
  ]);
  if (profile.error) throw new Error(profile.error.message);
  if (roles.error) throw new Error(roles.error.message);
  if (!profile.data) return null;
  return {
    userId: profile.data.user_id,
    email: profile.data.email,
    fullName: profile.data.full_name,
    country: profile.data.country,
    preferredLanguage: profile.data.preferred_language === "en" ? "en" : "pt",
    status: profile.data.status,
    roles: (roles.data ?? []).map((row) => row.role as AppRole),
  };
}

export async function requireApproved(supabase: Client, userId: string): Promise<void> {
  const { data, error } = await supabase.rpc("is_approved", { _user_id: userId });
  if (error) throw new Error(error.message);
  if (!data) throw new Error("Account awaiting approval");
}

export async function requireAdmin(supabase: Client, userId: string): Promise<void> {
  await requireApproved(supabase, userId);
  const { data, error } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
  if (error) throw new Error(error.message);
  if (!data) throw new Error("Administrators only");
}

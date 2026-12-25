export type AccountStatus = "pending" | "approved" | "rejected" | "suspended";
export type AppRole = "admin" | "seller" | "customer";

export interface Account {
  userId: string;
  email: string | null;
  fullName: string | null;
  country: string | null;
  preferredLanguage: "pt" | "en";
  status: AccountStatus;
  roles: AppRole[];
}

/** Only accounts the administrator approved may use the platform. */
export function canUsePlatform(account: Pick<Account, "status"> | null | undefined): boolean {
  return account?.status === "approved";
}

export function isAdmin(account: Pick<Account, "status" | "roles"> | null | undefined): boolean {
  return canUsePlatform(account) && (account?.roles.includes("admin") ?? false);
}

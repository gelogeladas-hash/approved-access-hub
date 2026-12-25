import { describe, expect, it } from "vitest";
import { canUsePlatform, isAdmin } from "@/lib/account";
import { parsePrefs } from "@/lib/prefs";

describe("account approval", () => {
  it("lets only accounts the administrator approved use the platform", () => {
    expect(canUsePlatform({ status: "approved" })).toBe(true);
    expect(canUsePlatform({ status: "pending" })).toBe(false);
    expect(canUsePlatform({ status: "rejected" })).toBe(false);
    expect(canUsePlatform({ status: "suspended" })).toBe(false);
    expect(canUsePlatform(null)).toBe(false);
  });

  it("treats an admin role on an unapproved account as no admin access", () => {
    expect(isAdmin({ status: "approved", roles: ["admin", "customer"] })).toBe(true);
    expect(isAdmin({ status: "suspended", roles: ["admin"] })).toBe(false);
    expect(isAdmin({ status: "approved", roles: ["customer"] })).toBe(false);
  });
});

describe("site language", () => {
  it("offers Portuguese and English, defaulting to Portuguese", () => {
    expect(parsePrefs("", "pt-PT,pt;q=0.9").lang).toBe("pt");
    expect(parsePrefs("", "en-GB,en;q=0.9").lang).toBe("en");
    expect(parsePrefs("", null).lang).toBe("pt");
    expect(parsePrefs("ep_lang=en; ep_theme=light", "pt-PT")).toEqual({ lang: "en", theme: "light" });
  });
});

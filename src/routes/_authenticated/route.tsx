import { createFileRoute, Link, Outlet, redirect, useRouter } from "@tanstack/react-router";
import { Clock, ShieldAlert } from "lucide-react";
import { ManageAccountControl, SignOutControl } from "@/components/auth-controls";
import { LoadError, SitePage } from "@/components/site-page";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/hooks/use-i18n";
import { canUsePlatform, isAdmin, type Account } from "@/lib/account";
import { getMyAccount } from "@/lib/account.functions";

export const Route = createFileRoute("/_authenticated")({
  beforeLoad: async ({ context }): Promise<{ account: Account | null }> => {
    if (!context.session) throw redirect({ to: "/login" });
    try {
      return { account: await getMyAccount() };
    } catch (error) {
      console.error("Could not load the account", error);
      return { account: null };
    }
  },
  component: AuthenticatedLayout,
});

const tabClass =
  "shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-secondary data-[status=active]:text-foreground";

function AuthenticatedLayout() {
  const { account } = Route.useRouteContext();
  const { t } = useI18n();
  const router = useRouter();

  if (!account) {
    return (
      <SitePage account={null}>
        <div className="mx-auto max-w-xl px-4 py-16">
          <LoadError onRetry={() => void router.invalidate()} />
        </div>
      </SitePage>
    );
  }

  if (!canUsePlatform(account)) {
    const copy =
      account.status === "rejected"
        ? { title: t.pending.rejectedTitle, text: t.pending.rejectedText }
        : account.status === "suspended"
          ? { title: t.pending.suspendedTitle, text: t.pending.suspendedText }
          : { title: t.pending.pendingTitle, text: t.pending.pendingText };
    const Icon = account.status === "pending" ? Clock : ShieldAlert;
    return (
      <SitePage account={account}>
        <div className="mx-auto max-w-lg px-4 py-14">
          <div className="rounded-2xl border border-border bg-card p-6 text-center shadow-card sm:p-10">
            <Icon className="mx-auto size-10 text-warning" aria-hidden="true" />
            <h1 className="mt-5 text-2xl font-semibold text-foreground">{copy.title}</h1>
            <p className="mt-3 text-sm text-muted-foreground">{copy.text}</p>
            {account.email ? (
              <p className="mt-4 text-xs text-muted-foreground">
                {t.pending.signedInAs} <span className="font-medium text-foreground">{account.email}</span>
              </p>
            ) : null}
            <div className="mt-6 flex flex-col gap-2">
              {account.status === "pending" ? (
                <Button onClick={() => void router.invalidate()}>{t.pending.refresh}</Button>
              ) : null}
              <ManageAccountControl />
              <SignOutControl variant="ghost" />
            </div>
          </div>
        </div>
      </SitePage>
    );
  }

  return (
    <SitePage account={account}>
      <div className="border-b border-border">
        <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-3">
          <Link to="/dashboard" className={tabClass}>
            {t.nav.dashboard}
          </Link>
          <Link to="/my-library" className={tabClass}>
            {t.nav.library}
          </Link>
          <Link to="/my-purchases" className={tabClass}>
            {t.nav.purchases}
          </Link>
          <Link to="/my-profile" className={tabClass}>
            {t.nav.profile}
          </Link>
          {isAdmin(account) ? (
            <Link to="/admin" className={tabClass}>
              {t.nav.admin}
            </Link>
          ) : null}
        </nav>
      </div>
      <div className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </div>
    </SitePage>
  );
}

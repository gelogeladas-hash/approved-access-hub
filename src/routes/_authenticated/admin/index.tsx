import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadError } from "@/components/site-page";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/hooks/use-i18n";
import { lovable } from "@/integrations/lovable-client";
import type { AccountStatus } from "@/lib/account";
import { getAccountCounts } from "@/lib/admin.functions";

export const Route = createFileRoute("/_authenticated/admin/")({
  component: AdminHome,
});

const STATUSES: AccountStatus[] = ["pending", "approved", "rejected", "suspended"];

function AdminHome() {
  const { t } = useI18n();
  const { data: session } = lovable.auth.useSession();
  const counts = useQuery({
    queryKey: ["admin-account-counts"],
    queryFn: () => getAccountCounts(),
    enabled: !!session,
    retry: false,
  });
  return (
    <div>
      <h1 className="text-3xl font-semibold text-foreground">{t.admin.title}</h1>
      <p className="mt-2 text-muted-foreground">{t.admin.intro}</p>
      <div className="mt-6">
        {counts.isError ? (
          <LoadError onRetry={() => void counts.refetch()} />
        ) : (
          <>
            {counts.data && counts.data.pending > 0 ? (
              <div className="mb-4 flex flex-col gap-3 rounded-2xl border border-primary/50 bg-accent p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm font-medium text-accent-foreground">
                  {counts.data.pending} {t.admin.waiting}
                </p>
                <Button asChild size="sm">
                  <Link to="/admin/users" search={{ status: "pending" }}>
                    {t.admin.manageAccounts}
                  </Link>
                </Button>
              </div>
            ) : null}
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {STATUSES.map((status) => (
                <Link
                  key={status}
                  to="/admin/users"
                  search={{ status }}
                  className="rounded-2xl border border-border bg-card p-5 shadow-card transition-colors hover:border-primary/60"
                >
                  <p className="text-sm text-muted-foreground">
                    {t.admin.accounts} · {t.admin.statuses[status]}
                  </p>
                  <p className="mt-1 font-display text-3xl font-semibold text-foreground">
                    {counts.data ? counts.data[status] : "…"}
                  </p>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

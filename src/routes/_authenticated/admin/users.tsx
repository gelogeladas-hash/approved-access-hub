import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { z } from "zod";
import { LoadError } from "@/components/site-page";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/hooks/use-i18n";
import { lovable } from "@/integrations/lovable-client";
import type { AccountStatus } from "@/lib/account";
import { listAccounts, setAccountStatus, type AdminAccountRow } from "@/lib/admin.functions";
import { formatDate } from "@/lib/i18n";

const STATUSES: AccountStatus[] = ["pending", "approved", "rejected", "suspended"];

function statusOf(value: string | undefined): AccountStatus {
  return STATUSES.find((status) => status === value) ?? "pending";
}

export const Route = createFileRoute("/_authenticated/admin/users")({
  validateSearch: z.object({ status: z.string().optional().catch(undefined) }),
  component: AdminUsers,
});

function AdminUsers() {
  const { t, lang } = useI18n();
  const search = Route.useSearch();
  const status = statusOf(search.status);
  const { data: session } = lovable.auth.useSession();
  const queryClient = useQueryClient();
  const change = useServerFn(setAccountStatus);

  const accounts = useQuery({
    queryKey: ["admin-accounts", status],
    queryFn: () => listAccounts({ data: { status } }),
    enabled: !!session,
    retry: false,
  });

  const mutation = useMutation({
    mutationFn: change,
    onSuccess: (result) => {
      if (result.ok) toast.success(t.admin.updated);
      else toast.error(result.reason === "admin" ? t.admin.adminProtected : t.admin.updateError);
      void queryClient.invalidateQueries({ queryKey: ["admin-accounts"] });
      void queryClient.invalidateQueries({ queryKey: ["admin-account-counts"] });
    },
    onError: () => toast.error(t.admin.updateError),
  });

  const act = (row: AdminAccountRow, next: AccountStatus) =>
    mutation.mutate({ data: { userId: row.userId, status: next } });

  const tab = (active: boolean) =>
    `shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
      active
        ? "border-primary bg-primary text-primary-foreground"
        : "border-border bg-card text-muted-foreground hover:text-foreground"
    }`;

  return (
    <div>
      <h1 className="text-3xl font-semibold text-foreground">{t.admin.accounts}</h1>
      <div className="-mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-2">
        {STATUSES.map((item) => (
          <Link key={item} to="/admin/users" search={{ status: item }} className={tab(item === status)}>
            {t.admin.statuses[item]}
          </Link>
        ))}
      </div>
      <div className="mt-4">
        {accounts.isError ? (
          <LoadError onRetry={() => void accounts.refetch()} />
        ) : !accounts.data ? (
          <p className="text-sm text-muted-foreground">{t.common.loading}</p>
        ) : accounts.data.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border px-6 py-10 text-center text-sm text-muted-foreground">
            {t.admin.empty}
          </p>
        ) : (
          <ul className="space-y-3">
            {accounts.data.map((row) => (
              <li
                key={row.userId}
                data-testid="account-row"
                className="rounded-2xl border border-border bg-card p-4 shadow-card sm:flex sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate font-semibold text-foreground">{row.fullName ?? t.admin.noName}</p>
                    {row.isAdmin ? <Badge variant="secondary">{t.admin.adminBadge}</Badge> : null}
                  </div>
                  <p className="truncate text-sm text-muted-foreground">{row.email ?? "—"}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {t.admin.registered}: {formatDate(row.createdAt, lang)}
                    {row.country ? ` · ${row.country}` : ""}
                  </p>
                </div>
                {row.isAdmin ? null : (
                  <div className="mt-3 flex shrink-0 flex-wrap gap-2 sm:mt-0">
                    {row.status === "pending" || row.status === "rejected" ? (
                      <Button size="sm" disabled={mutation.isPending} onClick={() => act(row, "approved")}>
                        {t.admin.approve}
                      </Button>
                    ) : null}
                    {row.status === "suspended" ? (
                      <Button size="sm" disabled={mutation.isPending} onClick={() => act(row, "approved")}>
                        {t.admin.reactivate}
                      </Button>
                    ) : null}
                    {row.status === "pending" ? (
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={mutation.isPending}
                        onClick={() => act(row, "rejected")}
                      >
                        {t.admin.reject}
                      </Button>
                    ) : null}
                    {row.status === "approved" ? (
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={mutation.isPending}
                        onClick={() => act(row, "suspended")}
                      >
                        {t.admin.suspend}
                      </Button>
                    ) : null}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { EmptyState, LoadError } from "@/components/site-page";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/hooks/use-i18n";
import { useMyPurchases } from "@/hooks/use-my-purchases";
import { formatDate } from "@/lib/i18n";

export const Route = createFileRoute("/_authenticated/my-purchases")({
  head: () => ({ meta: [{ title: "Compras — Ebook Pay" }, { name: "robots", content: "noindex" }] }),
  component: PurchasesPage,
});

function PurchasesPage() {
  const { t, lang } = useI18n();
  const purchases = useMyPurchases();
  return (
    <div>
      <h1 className="text-3xl font-semibold text-foreground">{t.dash.purchasesTitle}</h1>
      <div className="mt-6">
        {purchases.isError ? (
          <LoadError onRetry={() => void purchases.refetch()} />
        ) : !purchases.data ? (
          <p className="text-sm text-muted-foreground">{t.common.loading}</p>
        ) : purchases.data.length === 0 ? (
          <EmptyState title={t.dash.purchasesEmptyTitle} text={t.dash.purchasesEmptyText}>
            <Button asChild>
              <Link to="/marketplace">{t.home.explore}</Link>
            </Button>
          </EmptyState>
        ) : (
          <ul className="space-y-3">
            {purchases.data.map((item) => (
              <li
                key={item.id}
                className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 rounded-2xl border border-border bg-card p-4 shadow-card"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold text-foreground">{item.productTitle}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {t.dash.order} {item.orderNumber}
                  </p>
                </div>
                <p className="shrink-0 text-sm text-muted-foreground">{formatDate(item.purchasedAt, lang)}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

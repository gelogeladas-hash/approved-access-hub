import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductCover } from "@/components/product-card";
import { EmptyState, LoadError } from "@/components/site-page";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/hooks/use-i18n";
import { useMyPurchases } from "@/hooks/use-my-purchases";
import { formatDate } from "@/lib/i18n";

export const Route = createFileRoute("/_authenticated/my-library")({
  head: () => ({ meta: [{ title: "Biblioteca — Ebook Pay" }, { name: "robots", content: "noindex" }] }),
  component: LibraryPage,
});

function LibraryPage() {
  const { t, lang } = useI18n();
  const purchases = useMyPurchases();
  return (
    <div>
      <h1 className="text-3xl font-semibold text-foreground">{t.dash.libraryTitle}</h1>
      <div className="mt-6">
        {purchases.isError ? (
          <LoadError onRetry={() => void purchases.refetch()} />
        ) : !purchases.data ? (
          <p className="text-sm text-muted-foreground">{t.common.loading}</p>
        ) : purchases.data.length === 0 ? (
          <EmptyState title={t.dash.libraryEmptyTitle} text={t.dash.libraryEmptyText}>
            <Button asChild>
              <Link to="/marketplace">{t.home.explore}</Link>
            </Button>
          </EmptyState>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {purchases.data.map((item) => (
              <div key={item.id} className="rounded-2xl border border-border bg-card p-3 shadow-card">
                <ProductCover title={item.productTitle} />
                <p className="mt-3 px-1 text-xs text-muted-foreground">{formatDate(item.purchasedAt, lang)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { createFileRoute, getRouteApi, Link } from "@tanstack/react-router";
import { BookOpen, Receipt, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/hooks/use-i18n";
import { useMyPurchases } from "@/hooks/use-my-purchases";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: "A minha conta — Ebook Pay" }, { name: "robots", content: "noindex" }] }),
  component: DashboardPage,
});

const parent = getRouteApi("/_authenticated");

function DashboardPage() {
  const { t } = useI18n();
  const { account } = parent.useRouteContext();
  const purchases = useMyPurchases();
  const count = purchases.isError ? "—" : purchases.data ? String(purchases.data.length) : "…";
  const name = account?.fullName ?? account?.email ?? "";
  const cards = [
    { icon: BookOpen, label: t.dash.libraryCount, value: count },
    { icon: Receipt, label: t.dash.purchasesCount, value: count },
    { icon: ShieldCheck, label: t.dash.status, value: t.dash.approved },
  ];
  return (
    <div>
      <h1 className="text-3xl font-semibold text-foreground">
        {t.dash.welcome}
        {name ? `, ${name}` : ""}
      </h1>
      <p className="mt-2 text-muted-foreground">{t.dash.intro}</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {cards.map((card) => (
          <div key={card.label} className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <card.icon className="size-5 text-brand" aria-hidden="true" />
            <p className="mt-3 text-sm text-muted-foreground">{card.label}</p>
            <p className="mt-1 font-display text-2xl font-semibold text-foreground">{card.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        <Button asChild>
          <Link to="/my-library">{t.dash.openLibrary}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/my-purchases">{t.dash.openPurchases}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/my-profile">{t.dash.editProfile}</Link>
        </Button>
      </div>
    </div>
  );
}

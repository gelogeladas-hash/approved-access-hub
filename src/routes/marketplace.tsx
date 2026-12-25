import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, type ErrorComponentProps } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { z } from "zod";
import { ProductCard } from "@/components/product-card";
import { EmptyState, LoadError, SitePage } from "@/components/site-page";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/hooks/use-i18n";
import { categoriesQuery, productsQuery } from "@/lib/queries";

const searchSchema = z.object({
  q: z.string().optional().catch(undefined),
  category: z.string().optional().catch(undefined),
});

function filtersOf(search: { q?: string | undefined; category?: string | undefined }) {
  const q = search.q?.trim().slice(0, 80);
  const category = search.category?.slice(0, 60);
  return { ...(q ? { q } : {}), ...(category ? { category } : {}) };
}

export const Route = createFileRoute("/marketplace")({
  validateSearch: searchSchema,
  loaderDeps: ({ search }) => ({ q: search.q, category: search.category }),
  loader: async ({ context, deps }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(categoriesQuery()),
      context.queryClient.ensureQueryData(productsQuery(filtersOf(deps))),
    ]);
  },
  head: () => ({
    meta: [
      { title: "Marketplace — Ebook Pay" },
      { name: "description", content: "Explore e-books, guias e documentos digitais publicados no Ebook Pay." },
      { property: "og:title", content: "Marketplace — Ebook Pay" },
      { property: "og:description", content: "Browse e-books, guides and digital documents published on Ebook Pay." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MarketplacePage,
  errorComponent: MarketplaceError,
  notFoundComponent: () => null,
});

function MarketplaceError({ reset }: ErrorComponentProps) {
  return (
    <SitePage>
      <div className="mx-auto max-w-xl px-4 py-16">
        <LoadError onRetry={reset} />
      </div>
    </SitePage>
  );
}

function MarketplacePage() {
  const { t, lang } = useI18n();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const filters = filtersOf(search);
  const { data: categories } = useSuspenseQuery(categoriesQuery());
  const { data: products } = useSuspenseQuery(productsQuery(filters));
  const [term, setTerm] = useState(search.q ?? "");
  const filtered = Boolean(filters.q || filters.category);

  useEffect(() => {
    setTerm(search.q ?? "");
  }, [search.q]);

  const onSearch = (event: FormEvent) => {
    event.preventDefault();
    const q = term.trim();
    void navigate({ to: ".", search: { ...(q ? { q } : {}), ...(filters.category ? { category: filters.category } : {}) } });
  };

  const chip = (active: boolean) =>
    `shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
      active
        ? "border-primary bg-primary text-primary-foreground"
        : "border-border bg-card text-muted-foreground hover:text-foreground"
    }`;

  return (
    <SitePage>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-semibold text-foreground sm:text-4xl">{t.market.title}</h1>
        <p className="mt-2 text-muted-foreground">{t.market.text}</p>
        <form onSubmit={onSearch} className="mt-6 flex max-w-xl gap-2" role="search">
          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              placeholder={t.home.searchPlaceholder}
              aria-label={t.home.search}
              className="h-11 pl-9"
            />
          </div>
          <Button type="submit" className="h-11">
            {t.home.search}
          </Button>
        </form>
        <div className="-mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-2">
          <Link to="/marketplace" search={filters.q ? { q: filters.q } : {}} className={chip(!filters.category)}>
            {t.market.all}
          </Link>
          {categories.map((category) => (
            <Link
              key={category.id}
              to="/marketplace"
              search={{ ...(filters.q ? { q: filters.q } : {}), category: category.slug }}
              className={chip(filters.category === category.slug)}
            >
              {lang === "pt" ? category.namePt : category.nameEn}
            </Link>
          ))}
        </div>
        <div className="mt-6">
          {products.length === 0 ? (
            filtered ? (
              <EmptyState title={t.market.noResultsTitle} text={t.market.noResultsText}>
                <Button asChild variant="outline">
                  <Link to="/marketplace">{t.market.clear}</Link>
                </Button>
              </EmptyState>
            ) : (
              <EmptyState title={t.market.emptyTitle} text={t.market.emptyText} />
            )
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </SitePage>
  );
}

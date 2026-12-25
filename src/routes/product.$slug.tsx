import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { ProductCover, ProductPrice } from "@/components/product-card";
import { EmptyState, LoadError, SitePage } from "@/components/site-page";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/hooks/use-i18n";
import { productQuery } from "@/lib/queries";

export const Route = createFileRoute("/product/$slug")({
  loader: async ({ context, params }) => {
    const product = await context.queryClient.ensureQueryData(productQuery(params.slug));
    if (!product) throw notFound();
    return { title: product.title, description: product.description.slice(0, 160) };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — Ebook Pay` },
          { name: "description", content: loaderData.description || loaderData.title },
          { property: "og:title", content: `${loaderData.title} — Ebook Pay` },
          { property: "og:description", content: loaderData.description || loaderData.title },
          { property: "og:type", content: "product" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Ebook Pay" }, { name: "robots", content: "noindex" }],
  }),
  component: ProductPage,
  errorComponent: ProductError,
  notFoundComponent: ProductNotFound,
});

function ProductError({ reset }: ErrorComponentProps) {
  return (
    <SitePage>
      <div className="mx-auto max-w-xl px-4 py-16">
        <LoadError onRetry={reset} />
      </div>
    </SitePage>
  );
}

function ProductNotFound() {
  const { t } = useI18n();
  return (
    <SitePage>
      <div className="mx-auto max-w-xl px-4 py-16">
        <EmptyState title={t.product.notFoundTitle} text={t.product.notFoundText}>
          <Button asChild variant="outline">
            <Link to="/marketplace">{t.product.back}</Link>
          </Button>
        </EmptyState>
      </div>
    </SitePage>
  );
}

function ProductPage() {
  const { t, lang } = useI18n();
  const { slug } = Route.useParams();
  const { data: product } = useSuspenseQuery(productQuery(slug));
  if (!product) return <ProductNotFound />;
  return (
    <SitePage>
      <div className="mx-auto max-w-5xl px-4 py-8">
        <Link to="/marketplace" className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground">
          <ArrowLeft className="size-4" aria-hidden="true" /> {t.product.back}
        </Link>
        <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
          <ProductCover title={product.title} className="mx-auto w-full max-w-xs md:max-w-none" />
          <div className="min-w-0">
            {product.category ? (
              <p className="text-sm font-medium text-brand">
                {lang === "pt" ? product.category.namePt : product.category.nameEn}
              </p>
            ) : null}
            <h1 className="mt-1 text-3xl font-semibold text-foreground sm:text-4xl">{product.title}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{t.product.digital}</p>
            <div className="mt-5 text-2xl">
              <ProductPrice product={product} />
            </div>
            <Button size="lg" className="mt-5 w-full sm:w-auto" disabled>
              {t.product.buy}
            </Button>
            <p className="mt-2 text-sm text-muted-foreground">{t.product.buyUnavailable}</p>
            <p className="mt-8 whitespace-pre-line leading-relaxed text-muted-foreground">{product.description}</p>
          </div>
        </div>
      </div>
    </SitePage>
  );
}

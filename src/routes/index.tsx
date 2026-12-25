import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowRight, CreditCard, Search, ShieldCheck, Smartphone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { SignUpControl } from "@/components/auth-controls";
import { LogoMark } from "@/components/logo";
import { ProductCard } from "@/components/product-card";
import { EmptyState, LoadError, SitePage } from "@/components/site-page";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/hooks/use-i18n";
import { lovable } from "@/integrations/lovable-client";
import { categoriesQuery, productsQuery } from "@/lib/queries";

const RECENT = { limit: 8 };

export const Route = createFileRoute("/")({
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(categoriesQuery()),
      context.queryClient.ensureQueryData(productsQuery(RECENT)),
    ]);
  },
  head: () => ({
    meta: [
      { title: "Ebook Pay — O seu conhecimento. O seu marketplace." },
      {
        name: "description",
        content:
          "Compre e venda e-books, guias e documentos digitais. Marketplace global criado em Angola, com preços em AOA, USD e EUR.",
      },
      { property: "og:title", content: "Ebook Pay — Your Knowledge. Your Marketplace." },
      {
        property: "og:description",
        content: "Buy and sell e-books, guides and digital documents. A global marketplace created in Angola.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
  errorComponent: HomeError,
  notFoundComponent: () => null,
});

function HomeError({ reset }: ErrorComponentProps) {
  return (
    <SitePage>
      <div className="mx-auto max-w-xl px-4 py-16">
        <LoadError onRetry={reset} />
      </div>
    </SitePage>
  );
}

function HomePage() {
  const { t, lang } = useI18n();
  const navigate = useNavigate();
  const { data: session } = lovable.auth.useSession();
  const { data: categories } = useSuspenseQuery(categoriesQuery());
  const { data: products } = useSuspenseQuery(productsQuery(RECENT));
  const [term, setTerm] = useState("");

  const onSearch = (event: FormEvent) => {
    event.preventDefault();
    const q = term.trim();
    void navigate({ to: "/marketplace", search: q ? { q } : {} });
  };

  return (
    <SitePage>
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute inset-0 bg-glow" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:items-center md:py-24">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
              {t.home.badge}
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl md:text-6xl">
              {lang === "pt" ? (
                <>
                  O seu conhecimento. <span className="block text-gradient-primary">O seu marketplace.</span>
                </>
              ) : (
                <>
                  Your Knowledge. <span className="block text-gradient-primary">Your Marketplace.</span>
                </>
              )}
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">{t.home.heroText}</p>
            <form onSubmit={onSearch} className="mt-7 flex max-w-xl gap-2" role="search">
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
                  className="h-12 pl-9"
                />
              </div>
              <Button type="submit" size="lg" className="h-12 shadow-elegant">
                {t.home.search}
              </Button>
            </form>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="font-medium">AOA · USD · EUR</span>
              <Link to="/marketplace" className="inline-flex items-center gap-1 font-medium text-brand">
                {t.home.explore} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="relative mx-auto hidden w-full max-w-sm md:block" aria-hidden="true">
            <div className="absolute inset-6 rounded-full bg-primary/25 blur-3xl" />
            <LogoMark className="relative size-full drop-shadow-2xl" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">{t.home.categories}</h2>
        <p className="mt-2 text-muted-foreground">{t.home.categoriesText}</p>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((category) => (
            <Link
              key={category.id}
              to="/marketplace"
              search={{ category: category.slug }}
              className="rounded-xl border border-border bg-card px-4 py-4 text-sm font-medium text-foreground shadow-card transition-colors hover:border-primary/60"
            >
              {lang === "pt" ? category.namePt : category.nameEn}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">{t.home.recent}</h2>
          <Link to="/marketplace" className="shrink-0 text-sm font-medium text-brand">
            {t.home.seeAll}
          </Link>
        </div>
        <div className="mt-6">
          {products.length === 0 ? (
            <EmptyState title={t.market.emptyTitle} text={t.market.emptyText} />
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="border-y border-border bg-card/40">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">{t.home.howTitle}</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {t.home.how.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <span className="font-display text-sm font-semibold text-brand">0{index + 1}</span>
                <h3 className="mt-3 text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-14 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
          <ShieldCheck className="size-6 text-brand" aria-hidden="true" />
          <h2 className="mt-4 text-2xl font-semibold text-foreground">{t.home.sellTitle}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{t.home.sellText}</p>
          {session ? null : <SignUpControl className="mt-5 max-w-56" />}
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
          <div className="flex gap-3 text-brand">
            <Smartphone className="size-6" aria-hidden="true" />
            <CreditCard className="size-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-2xl font-semibold text-foreground">{t.home.paymentsTitle}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{t.home.paymentsText}</p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-16">
        <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">{t.home.faqTitle}</h2>
        <Accordion type="single" collapsible className="mt-4">
          {t.home.faq.map((item) => (
            <AccordionItem key={item.q} value={item.q}>
              <AccordionTrigger className="text-left">{item.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </SitePage>
  );
}

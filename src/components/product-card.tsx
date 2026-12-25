import { Link } from "@tanstack/react-router";
import { BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useI18n } from "@/hooks/use-i18n";
import type { Product } from "@/lib/catalog.functions";
import { formatPrice } from "@/lib/i18n";

export function ProductCover({ title, className = "" }: { title: string; className?: string }) {
  return (
    <div
      className={`relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-xl bg-secondary p-4 ${className}`}
    >
      <div className="absolute inset-0 bg-glow" aria-hidden="true" />
      <BookOpen className="relative size-6 text-brand" aria-hidden="true" />
      <p className="relative line-clamp-4 font-display text-base font-semibold leading-snug text-foreground">{title}</p>
    </div>
  );
}

export function ProductPrice({ product }: { product: Product }) {
  const { lang } = useI18n();
  const hasPromo = product.promoPrice !== null && product.promoPrice < product.price;
  return (
    <p className="flex flex-wrap items-baseline gap-x-2">
      <span className="font-semibold text-foreground">
        {formatPrice(hasPromo && product.promoPrice !== null ? product.promoPrice : product.price, product.currency, lang)}
      </span>
      {hasPromo ? (
        <span className="text-sm text-muted-foreground line-through">
          {formatPrice(product.price, product.currency, lang)}
        </span>
      ) : null}
    </p>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { t, lang } = useI18n();
  const hasPromo = product.promoPrice !== null && product.promoPrice < product.price;
  return (
    <Link
      to="/product/$slug"
      params={{ slug: product.slug }}
      className="group flex flex-col gap-3 rounded-2xl border border-border bg-card p-3 shadow-card transition-transform hover:-translate-y-0.5"
    >
      <ProductCover title={product.title} />
      <div className="min-w-0 px-1 pb-1">
        <div className="flex items-center gap-2">
          {product.category ? (
            <span className="truncate text-xs text-muted-foreground">
              {lang === "pt" ? product.category.namePt : product.category.nameEn}
            </span>
          ) : null}
          {hasPromo ? <Badge className="shrink-0">{t.market.promo}</Badge> : null}
        </div>
        <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-foreground">{product.title}</h3>
        <div className="mt-2 text-sm">
          <ProductPrice product={product} />
        </div>
      </div>
    </Link>
  );
}

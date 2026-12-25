import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/hooks/use-i18n";
import type { Account } from "@/lib/account";

export function SitePage({ children, account }: { children: ReactNode; account?: Account | null }) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {account === undefined ? <SiteHeader /> : <SiteHeader account={account} />}
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function EmptyState({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-card/50 px-6 py-12 text-center">
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">{text}</p>
      {children ? <div className="mt-5 flex justify-center">{children}</div> : null}
    </div>
  );
}

export function LoadError({ onRetry }: { onRetry: () => void }) {
  const { t } = useI18n();
  return (
    <div role="alert" className="rounded-2xl border border-border bg-card px-6 py-10 text-center">
      <p className="text-sm text-muted-foreground">{t.common.loadError}</p>
      <Button variant="outline" size="sm" className="mt-4" onClick={onRetry}>
        {t.common.retry}
      </Button>
    </div>
  );
}

export function LegalPage({ title, sections }: { title: string; sections: { h: string; p: string }[] }) {
  const { t } = useI18n();
  return (
    <SitePage>
      <article className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-semibold text-foreground sm:text-4xl">{title}</h1>
        <p className="mt-3 rounded-lg border border-border bg-muted px-3 py-2 text-xs text-muted-foreground">
          {t.legal.draft}
        </p>
        <div className="mt-8 space-y-8">
          {sections.map((section) => (
            <section key={section.h}>
              <h2 className="text-xl font-semibold text-foreground">{section.h}</h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">{section.p}</p>
            </section>
          ))}
        </div>
      </article>
    </SitePage>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site-page";
import { useI18n } from "@/hooks/use-i18n";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Termos e Condições — Ebook Pay" },
      { name: "description", content: "Termos e Condições do Ebook Pay, o marketplace global de produtos digitais." },
      { property: "og:title", content: "Terms and Conditions — Ebook Pay" },
      { property: "og:description", content: "Terms and Conditions for Ebook Pay, the global digital products marketplace." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  const { t } = useI18n();
  return <LegalPage title={t.legal.termsTitle} sections={t.legal.terms} />;
}

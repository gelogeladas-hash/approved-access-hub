import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site-page";
import { useI18n } from "@/hooks/use-i18n";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Sobre — Ebook Pay" },
      { name: "description", content: "Sobre do Ebook Pay, o marketplace global de produtos digitais." },
      { property: "og:title", content: "About — Ebook Pay" },
      { property: "og:description", content: "About for Ebook Pay, the global digital products marketplace." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  const { t } = useI18n();
  return <LegalPage title={t.legal.aboutTitle} sections={t.legal.about} />;
}

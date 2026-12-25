import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site-page";
import { useI18n } from "@/hooks/use-i18n";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Política de Privacidade — Ebook Pay" },
      { name: "description", content: "Política de Privacidade do Ebook Pay, o marketplace global de produtos digitais." },
      { property: "og:title", content: "Privacy Policy — Ebook Pay" },
      { property: "og:description", content: "Privacy Policy for Ebook Pay, the global digital products marketplace." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  const { t } = useI18n();
  return <LegalPage title={t.legal.privacyTitle} sections={t.legal.privacy} />;
}

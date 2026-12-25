import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/logo";
import { useI18n } from "@/hooks/use-i18n";

const linkClass = "text-sm text-muted-foreground transition-colors hover:text-foreground";

export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-[minmax(0,2fr)_1fr_1fr]">
        <div className="min-w-0">
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">{t.footer.text}</p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-sm font-semibold text-foreground">{t.footer.explore}</p>
          <Link to="/marketplace" className={linkClass}>
            {t.nav.marketplace}
          </Link>
          <Link to="/about" className={linkClass}>
            {t.nav.about}
          </Link>
          <Link to="/register" className={linkClass}>
            {t.auth.signUp}
          </Link>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-sm font-semibold text-foreground">{t.footer.legal}</p>
          <Link to="/terms" className={linkClass}>
            {t.footer.terms}
          </Link>
          <Link to="/privacy" className={linkClass}>
            {t.footer.privacy}
          </Link>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-muted-foreground">
          © 2026 Ebook Pay. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}

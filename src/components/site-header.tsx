import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { Menu, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { SignInControl, SignOutControl, SignUpControl } from "@/components/auth-controls";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useI18n } from "@/hooks/use-i18n";
import { lovable } from "@/integrations/lovable-client";
import { isAdmin, type Account } from "@/lib/account";
import { getMyAccount } from "@/lib/account.functions";

const linkClass =
  "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground";

export function SiteHeader({ account }: { account?: Account | null }) {
  const { t, lang, setLang, theme, setTheme } = useI18n();
  const { data: session } = lovable.auth.useSession();
  const [open, setOpen] = useState(false);
  const userId = session?.user.id;
  const accountQuery = useQuery({
    queryKey: ["my-account", userId ?? ""],
    queryFn: () => getMyAccount(),
    enabled: !!userId && account === undefined,
    retry: false,
  });
  const current = account ?? accountQuery.data ?? null;
  const admin = isAdmin(current);
  const displayName = session?.user.name ?? session?.user.email ?? "";

  const links = (
    <>
      <Link to="/marketplace" className={linkClass} onClick={() => setOpen(false)}>
        {t.nav.marketplace}
      </Link>
      <Link to="/about" className={linkClass} onClick={() => setOpen(false)}>
        {t.nav.about}
      </Link>
      {session ? (
        <Link to="/dashboard" className={linkClass} onClick={() => setOpen(false)}>
          {t.nav.dashboard}
        </Link>
      ) : null}
      {admin ? (
        <Link to="/admin" className={linkClass} onClick={() => setOpen(false)}>
          {t.nav.admin}
        </Link>
      ) : null}
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4">
        <Logo />
        <nav className="hidden items-center md:flex">{links}</nav>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="font-semibold"
            aria-label={t.nav.language}
            onClick={() => setLang(lang === "pt" ? "en" : "pt")}
          >
            {lang === "pt" ? "EN" : "PT"}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label={theme === "dark" ? t.nav.themeLight : t.nav.themeDark}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? <Sun /> : <Moon />}
          </Button>
          <div className="hidden items-center gap-2 md:flex">
            {session ? (
              <SignOutControl variant="outline" size="sm" />
            ) : (
              <>
                <SignInControl variant="ghost" size="sm" />
                <SignUpControl size="sm" />
              </>
            )}
          </div>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label={t.nav.menu}>
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm">
              <SheetHeader>
                <SheetTitle>{t.nav.menu}</SheetTitle>
                <SheetDescription>{session ? displayName : t.brand.tagline}</SheetDescription>
              </SheetHeader>
              <nav className="flex flex-col px-2">{links}</nav>
              <div className="mt-4 flex flex-col gap-2 px-4">
                {session ? (
                  <SignOutControl />
                ) : (
                  <>
                    <SignUpControl />
                    <SignInControl />
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

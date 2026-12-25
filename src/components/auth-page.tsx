import { Link } from "@tanstack/react-router";
import { SignInControl, SignUpControl } from "@/components/auth-controls";
import { LogoMark } from "@/components/logo";
import { SitePage } from "@/components/site-page";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/hooks/use-i18n";
import { lovable } from "@/integrations/lovable-client";

interface AuthPageProps {
  mode: "login" | "register";
  error?: string | undefined;
  errorDescription?: string | undefined;
}

export function AuthPage({ mode, error, errorDescription }: AuthPageProps) {
  const { t } = useI18n();
  const { data: session } = lovable.auth.useSession();
  const login = mode === "login";
  return (
    <SitePage>
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 bg-glow" aria-hidden="true" />
        <div className="relative mx-auto max-w-md px-4 py-14">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
            <LogoMark className="size-14" />
            <h1 className="mt-5 text-2xl font-semibold text-foreground">
              {login ? t.auth.loginTitle : t.auth.registerTitle}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">{login ? t.auth.loginText : t.auth.registerText}</p>

            {error ? (
              <div role="alert" className="mt-5 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3">
                <p className="text-sm font-semibold text-foreground">{t.auth.errorTitle}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {errorDescription ?? (error === "access_denied" ? t.auth.errorDenied : t.auth.errorRetry)}
                </p>
              </div>
            ) : null}

            {session ? (
              <div className="mt-6">
                <p className="text-sm text-muted-foreground">{t.auth.alreadyIn}</p>
                <Button asChild className="mt-3 w-full">
                  <Link to="/dashboard">{t.auth.goDashboard}</Link>
                </Button>
              </div>
            ) : (
              <div className="mt-6 flex flex-col gap-3">
                {login ? (
                  <>
                    <SignInControl variant="default" size="lg" />
                    <p className="pt-2 text-sm text-muted-foreground">{t.auth.noAccount}</p>
                    <SignUpControl variant="outline" size="lg" />
                  </>
                ) : (
                  <>
                    <SignUpControl variant="default" size="lg" />
                    <p className="pt-2 text-sm text-muted-foreground">{t.auth.haveAccount}</p>
                    <SignInControl variant="outline" size="lg" />
                  </>
                )}
              </div>
            )}

            <p className="mt-6 border-t border-border pt-4 text-xs text-muted-foreground">
              {login ? t.auth.forgot : t.auth.approvalNote}
            </p>
          </div>
        </div>
      </div>
    </SitePage>
  );
}

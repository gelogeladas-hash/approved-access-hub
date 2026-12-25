import { AuthSessionProvider, type ClientSession } from "@lovable.dev/lovable-auth-js";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { Toaster } from "@/components/ui/sonner";
import { I18nProvider } from "@/hooks/use-i18n";
import { loadSession } from "@/integrations/auth/session";
import { lovable } from "@/integrations/lovable-client";
import { loadPrefs } from "@/lib/prefs.functions";
import type { Prefs } from "@/lib/prefs";
import { reportLovableError } from "../lib/lovable-error-reporting";

const DEFAULT_PREFS: Prefs = { lang: "pt", theme: "dark" };

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Página não encontrada · Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          A página que procura não existe ou foi movida. The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Ebook Pay
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Esta página não carregou · This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Algo correu mal do nosso lado. Something went wrong on our end.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Tentar novamente · Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Ebook Pay
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  headers: () => ({ "Cache-Control": "private, no-store" }),
  beforeLoad: async (): Promise<{ session: ClientSession | null; prefs: Prefs }> => {
    const [session, prefs] = await Promise.all([loadSession(), loadPrefs()]);
    return { session, prefs };
  },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Ebook Pay — O seu conhecimento. O seu marketplace." },
      {
        name: "description",
        content: "Ebook Pay: marketplace global de e-books e produtos digitais, criado em Angola.",
      },
      { name: "author", content: "Ebook Pay" },
      { property: "og:title", content: "Ebook Pay — Your Knowledge. Your Marketplace." },
      {
        property: "og:description",
        content: "Global marketplace for e-books and digital products, created in Angola.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Sora:wght@500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const prefs = useRouterState({
    select: (state) => (state.matches[0]?.context as { prefs?: Prefs } | undefined)?.prefs ?? DEFAULT_PREFS,
  });
  return (
    <html suppressHydrationWarning lang={prefs.lang === "pt" ? "pt-PT" : "en"} className={prefs.theme === "dark" ? "dark" : undefined}>
      <head>
        <HeadContent />
      </head>
      <body className="antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient, session, prefs } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <AuthSessionProvider client={lovable.auth} session={session}>
        <I18nProvider prefs={prefs}>
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
          <Toaster />
        </I18nProvider>
      </AuthSessionProvider>
    </QueryClientProvider>
  );
}

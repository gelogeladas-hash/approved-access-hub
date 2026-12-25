import { createFileRoute } from "@tanstack/react-router";
import { AuthPage } from "@/components/auth-page";

export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, unknown>): { error?: string; error_description?: string } => {
    const error = search["error"];
    const description = search["error_description"];
    return {
      ...(typeof error === "string" ? { error } : {}),
      ...(typeof description === "string" ? { error_description: description } : {}),
    };
  },
  head: () => ({
    meta: [
      { title: "Entrar — Ebook Pay" },
      { name: "description", content: "Entre na sua conta Ebook Pay." },
      { property: "og:title", content: "Sign in — Ebook Pay" },
      { property: "og:description", content: "Sign in to your Ebook Pay account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const search = Route.useSearch();
  return <AuthPage mode="login" error={search.error} errorDescription={search.error_description} />;
}

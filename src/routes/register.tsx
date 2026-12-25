import { createFileRoute } from "@tanstack/react-router";
import { AuthPage } from "@/components/auth-page";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Criar conta — Ebook Pay" },
      { name: "description", content: "Crie a sua conta Ebook Pay com qualquer email, incluindo @icloud.com." },
      { property: "og:title", content: "Create account — Ebook Pay" },
      { property: "og:description", content: "Create your Ebook Pay account with any email, including @icloud.com." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <AuthPage mode="register" />,
});

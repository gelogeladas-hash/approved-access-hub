import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { isAdmin } from "@/lib/account";

export const Route = createFileRoute("/_authenticated/admin")({
  beforeLoad: ({ context }) => {
    // Pending accounts stay on the approval screen; approved non-admins go back to their area.
    if (context.account && context.account.status === "approved" && !isAdmin(context.account)) {
      throw redirect({ to: "/dashboard" });
    }
  },
  head: () => ({ meta: [{ title: "Administração — Ebook Pay" }, { name: "robots", content: "noindex" }] }),
  component: () => <Outlet />,
});

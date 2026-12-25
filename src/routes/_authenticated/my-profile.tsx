import { useMutation } from "@tanstack/react-query";
import { createFileRoute, getRouteApi, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { ManageAccountControl, SignOutControl } from "@/components/auth-controls";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useI18n } from "@/hooks/use-i18n";
import { updateMyProfile } from "@/lib/account.functions";

export const Route = createFileRoute("/_authenticated/my-profile")({
  head: () => ({ meta: [{ title: "Perfil — Ebook Pay" }, { name: "robots", content: "noindex" }] }),
  component: ProfilePage,
});

const parent = getRouteApi("/_authenticated");

function ProfilePage() {
  const { t, setLang } = useI18n();
  const router = useRouter();
  const { account } = parent.useRouteContext();
  const save = useServerFn(updateMyProfile);
  const [fullName, setFullName] = useState(account?.fullName ?? "");
  const [country, setCountry] = useState(account?.country ?? "");
  const [language, setLanguage] = useState<"pt" | "en">(account?.preferredLanguage ?? "pt");

  const mutation = useMutation({
    mutationFn: save,
    onSuccess: () => {
      toast.success(t.dash.saved);
      setLang(language);
      void router.invalidate();
    },
    onError: () => toast.error(t.dash.saveError),
  });

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    mutation.mutate({ data: { fullName, country, preferredLanguage: language } });
  };

  return (
    <div className="max-w-xl">
      <h1 className="text-3xl font-semibold text-foreground">{t.dash.profileTitle}</h1>
      <form onSubmit={onSubmit} className="mt-6 space-y-4 rounded-2xl border border-border bg-card p-5 shadow-card">
        <div className="space-y-2">
          <Label htmlFor="email">{t.dash.email}</Label>
          <Input id="email" value={account?.email ?? ""} readOnly disabled />
        </div>
        <div className="space-y-2">
          <Label htmlFor="fullName">{t.dash.fullName}</Label>
          <Input
            id="fullName"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            required
            minLength={2}
            maxLength={120}
            autoComplete="name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="country">{t.dash.country}</Label>
          <Input
            id="country"
            value={country}
            onChange={(event) => setCountry(event.target.value)}
            maxLength={80}
            autoComplete="country-name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="language">{t.dash.language}</Label>
          <Select value={language} onValueChange={(value) => setLanguage(value === "en" ? "en" : "pt")}>
            <SelectTrigger id="language">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pt">Português (Portugal)</SelectItem>
              <SelectItem value="en">English</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button type="submit" disabled={mutation.isPending}>
          {t.dash.save}
        </Button>
      </form>
      <div className="mt-6 rounded-2xl border border-border bg-card p-5 shadow-card">
        <h2 className="text-lg font-semibold text-foreground">{t.dash.accountSection}</h2>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <ManageAccountControl />
          <SignOutControl variant="ghost" />
        </div>
      </div>
    </div>
  );
}

import { ManageAccountButton, SignInButton, SignOutButton, SignUpButton } from "@lovable.dev/lovable-auth-js";
import { useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { useI18n } from "@/hooks/use-i18n";
import { lovable } from "@/integrations/lovable-client";
import { authLocale } from "@/lib/prefs";

type Variant = NonNullable<ButtonProps["variant"]>;
type Size = NonNullable<ButtonProps["size"]>;

interface ControlProps {
  variant?: Variant;
  size?: Size;
  className?: string;
}

function messageOf(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  if (error && typeof error === "object" && "message" in error && typeof error.message === "string") {
    return error.message;
  }
  return "Error";
}

function ErrorText({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-2 text-sm text-destructive">
      {message}
    </p>
  );
}

export function SignInControl({ variant = "outline", size = "default", className }: ControlProps) {
  const { t, lang } = useI18n();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  return (
    <div className={className}>
      <SignInButton
        client={lovable.auth}
        callbackURL="/dashboard"
        errorCallbackURL="/login"
        locale={authLocale(lang)}
        onSignedIn={() => {
          void router.invalidate();
        }}
        onError={(e: unknown) => setError(messageOf(e))}
      >
        <Button variant={variant} size={size} className="w-full">
          {t.auth.signIn}
        </Button>
      </SignInButton>
      <ErrorText message={error} />
    </div>
  );
}

export function SignUpControl({ variant = "default", size = "default", className }: ControlProps) {
  const { t, lang } = useI18n();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  return (
    <div className={className}>
      <SignUpButton
        client={lovable.auth}
        callbackURL="/dashboard"
        errorCallbackURL="/login"
        locale={authLocale(lang)}
        onSignedIn={() => {
          void router.invalidate();
        }}
        onError={(e: unknown) => setError(messageOf(e))}
      >
        <Button variant={variant} size={size} className="w-full">
          {t.auth.signUp}
        </Button>
      </SignUpButton>
      <ErrorText message={error} />
    </div>
  );
}

export function SignOutControl({ variant = "outline", size = "default", className }: ControlProps) {
  const { t } = useI18n();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  return (
    <div className={className}>
      <SignOutButton
        client={lovable.auth}
        callbackURL="/"
        onSignedOut={() => {
          void router.invalidate();
        }}
        onError={(e: unknown) => setError(messageOf(e))}
      >
        <Button variant={variant} size={size} className="w-full">
          {t.auth.signOut}
        </Button>
      </SignOutButton>
      <ErrorText message={error} />
    </div>
  );
}

export function ManageAccountControl({ variant = "outline", size = "default", className }: ControlProps) {
  const { t, lang } = useI18n();
  const [error, setError] = useState<string | null>(null);
  return (
    <div className={className}>
      <ManageAccountButton client={lovable.auth} locale={authLocale(lang)} onError={(e: unknown) => setError(messageOf(e))}>
        <Button variant={variant} size={size} className="w-full">
          {t.auth.manage}
        </Button>
      </ManageAccountButton>
      <ErrorText message={error} />
    </div>
  );
}

import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/ebook-pay-logo.png.asset.json";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return <img src={logoAsset.url} alt="" width={512} height={512} className={cn("size-9 shrink-0", className)} />;
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("flex items-center gap-2.5", className)} aria-label="Ebook Pay">
      <LogoMark />
      <span className="font-display text-lg font-semibold tracking-tight text-foreground">
        Ebook <span className="text-brand">Pay</span>
      </span>
    </Link>
  );
}

import { useQuery } from "@tanstack/react-query";
import { lovable } from "@/integrations/lovable-client";
import { listMyPurchases } from "@/lib/account.functions";

export function useMyPurchases() {
  const { data: session } = lovable.auth.useSession();
  const userId = session?.user.id;
  return useQuery({
    queryKey: ["my-purchases", userId ?? ""],
    queryFn: () => listMyPurchases(),
    enabled: !!userId,
    retry: false,
  });
}

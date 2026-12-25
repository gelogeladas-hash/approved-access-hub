import { queryOptions } from "@tanstack/react-query";
import { getProduct, listCategories, listProducts } from "./catalog.functions";

export const categoriesQuery = () =>
  queryOptions({ queryKey: ["categories"], queryFn: () => listCategories(), staleTime: 300_000 });

export const productsQuery = (filters: { q?: string; category?: string; limit?: number }) =>
  queryOptions({
    queryKey: ["products", filters.q ?? "", filters.category ?? "", filters.limit ?? 24],
    queryFn: () => listProducts({ data: filters }),
    staleTime: 30_000,
  });

export const productQuery = (slug: string) =>
  queryOptions({ queryKey: ["product", slug], queryFn: () => getProduct({ data: { slug } }), staleTime: 30_000 });

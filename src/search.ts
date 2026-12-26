import { products } from "./store.ts";

export function searchProducts(params: URLSearchParams) {
  const query = params.get("q");
  if (query === null) throw new Error("Missing required search parameter q");
  const limit = Number(params.get("limit")!.trim());
  const found = products().filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase()),
  );
  return limit > 0 ? found.slice(0, limit) : found;
}

import { IBahan } from "@/app/types/resepiTypes";

import { clientFetch } from "@/app/lib/clientFetch";

export const getBahanBahan = async (search?: string): Promise<IBahan[]> => {
  return clientFetch<IBahan[], { name?: string }>("/v1/bahan-bahan", {
    query: search ? { name: search } : {},
  });
};

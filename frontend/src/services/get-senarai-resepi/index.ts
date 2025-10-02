import { clientFetch } from "@/app/lib/clientFetch";
import { ISenaraiResepi } from "@/app/types/resepiTypes";

export type SenaraiResepiQuery = {
  name?: string;
  jenis_hidangan?: string;
  bahan?: string[];
  page?: number;
};

export const getSenaraiResepi = async (
  query: SenaraiResepiQuery
): Promise<ISenaraiResepi> => {
  return clientFetch<ISenaraiResepi, SenaraiResepiQuery>("/v1/senarai-resepi", {
    query,
  });
};

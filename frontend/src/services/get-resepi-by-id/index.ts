import { clientFetch } from "@/app/lib/clientFetch";
import { IResepi } from "@/app/types/resepiTypes";

export const getResepiById = async (id: number): Promise<IResepi> => {
  return clientFetch<IResepi>(`/v1/resepi/${id}`);
};

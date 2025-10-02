import { useQuery } from "@tanstack/react-query";
import { IResepi } from "@/app/types/resepiTypes";
import { getResepiById } from "@/src/services/get-resepi-by-id";

export const useGetResepiById = (id: number) => {
  const {
    data = INITIAL_DATA,
    isFetching,
    isError,
    error,
    status,
  } = useQuery({
    queryKey: ["/v1/bahan-bahan", id], // use id in key (for caching)
    queryFn: () => getResepiById(id),
    enabled: !!id, // only fetch if id is defined,
    placeholderData: INITIAL_DATA,
    refetchOnWindowFocus: false,
  });

  return {
    data,
    isFetching,
    isError,
    error,
    status,
  };
};

const INITIAL_DATA: IResepi = {
  id: 0,
  name: "",
  punca: {
    name: "",
  },
  punca_url: "",
  masakan: {
    name: "",
  },
  jenis_diet: "",
  jenis_hidangan: "",
  saiz_hidangan: 0,
};

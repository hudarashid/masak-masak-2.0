import { ISenaraiResepi } from "@/app/types/resepiTypes";
import {
  getSenaraiResepi,
  SenaraiResepiQuery,
} from "@/src/services/get-senarai-resepi";
import { useQuery } from "@tanstack/react-query";
import { useDebounce } from "use-debounce";

const INITIAL_DATA: ISenaraiResepi = {
  items: [],
  count: 0,
};

export const useSenaraiResepi = (query: SenaraiResepiQuery) => {
  // debounce name search (optional)
  const [debouncedName] = useDebounce(query.name ?? "", 500);

  const finalQuery: SenaraiResepiQuery = {
    ...query,
    name: debouncedName || query.name,
  };

  const {
    data = INITIAL_DATA,
    isFetching,
    isError,
    error,
  } = useQuery<ISenaraiResepi>({
    queryKey: ["/v1/senarai-resepi", finalQuery],
    queryFn: () => getSenaraiResepi(finalQuery),
    enabled: true, // can toggle if want conditional fetch
    initialData: INITIAL_DATA,
    refetchOnWindowFocus: false,
  });

  return { data, isFetching, isError, error };
};

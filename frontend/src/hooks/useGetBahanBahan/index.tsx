import { useQuery } from "@tanstack/react-query";
import { IBahan } from "@/app/types/resepiTypes";
import { getBahanBahan } from "@/src/services/get-bahan-bahan";
import { useDebounce } from "use-debounce";

export const useBahanBahan = (search: string) => {
  const [debouncedSearch] = useDebounce(search, 500);

  const {
    data = INITIAL_DATA,
    isFetching,
    isError,
    error,
  } = useQuery({
    queryKey: ["/v1/bahan-bahan", debouncedSearch], // cache per search term
    queryFn: () => getBahanBahan(debouncedSearch),
    enabled: debouncedSearch.length > 0 || search.length === 0, // optional
    initialData: INITIAL_DATA,
    refetchOnWindowFocus: false,
  });

  return {
    data,
    isFetching,
    isError,
    error,
  };
};

const INITIAL_DATA: IBahan[] = [{ name: "" }];

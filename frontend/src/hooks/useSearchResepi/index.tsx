// TODO: RESET RESEPI SEARCH

import { useRef, useState } from "react";
import { useBahanBahan } from "../useGetBahanBahan";
import { useSenaraiResepi } from "../useGetSenaraiResepi";

export const useSearchResepi = () => {
  const searchBahanInput = useRef<HTMLInputElement>(null);
  const searchResepiInput = useRef<HTMLInputElement>(null);

  const [bahanSearch, setBahanSearch] = useState("");
  const [resepiSearch, setResepiSearch] = useState("");
  const [selectedBahan, setSelectedBahan] = useState<string[]>([]);
  const [selectedJenisHidangan, setSelectedJenisHidangan] = useState<
    string | undefined
  >();

  // API hook
  const { data: bahanBahan, isFetching: isBahanLoading } =
    useBahanBahan(bahanSearch);

  const { data: resepiData, isFetching: isResepiLoading } = useSenaraiResepi({
    bahan: selectedBahan,
    jenis_hidangan: selectedJenisHidangan,
    name: resepiSearch,
  });

  // Handlers
  const handleRemoveBahan = (name: string) => {
    setSelectedBahan((prev) => prev.filter((b) => b !== name));
  };

  const handleRemoveAllBahan = () => {
    setSelectedBahan([]);
  };

  const handleResetSearchResepi = () => {
    setBahanSearch("");
    setResepiSearch("");
    setSelectedBahan([]);
    setSelectedJenisHidangan(undefined);
  };

  return {
    state: {
      searchResepiInput: searchResepiInput,
      bahanSearch: bahanSearch,
      searchBahanInput: searchBahanInput,
      resepiSearch: resepiSearch,
      selectedBahan: selectedBahan,
      selectedJenisHidangan: selectedJenisHidangan,
      bahanBahan: bahanBahan,
      isBahanLoading: isBahanLoading,
      resepiData: resepiData,
      isResepiLoading: isResepiLoading,
    },
    method: {
      setBahanSearch: setBahanSearch,
      setResepiSearch: setResepiSearch,
      setSelectedBahan: setSelectedBahan,
      setSelectedJenisHidangan: setSelectedJenisHidangan,
      handleRemoveBahan: handleRemoveBahan,
      handleRemoveAllBahan: handleRemoveAllBahan,
      handleResetSearchResepi: handleResetSearchResepi,
    },
  };
};

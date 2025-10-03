"use client";

import { Box, HStack, Stack } from "@chakra-ui/react";
import { Button } from "@/components/ui/button";
import PopoverBahanBahan from "./PopoverBahanBahan";
import SelectJenisHidangan from "./SelectJenisHidangan";
import SearchResepiByName from "./SearchResepiByName";
import { Dispatch, RefObject, SetStateAction } from "react";
import { IBahan, ISenaraiResepi } from "@/app/types/resepiTypes";

type ISearchResepi = {
  state: {
    searchResepiInput: RefObject<HTMLInputElement>;
    bahanSearch: string;
    searchBahanInput: RefObject<HTMLInputElement>;
    resepiSearch: string;
    selectedBahan: string[];
    selectedJenisHidangan: string | undefined;
    bahanBahan: IBahan[];
    isBahanLoading: boolean;
    resepiData: ISenaraiResepi;
    isResepiLoading: boolean;
  };
  method: {
    setBahanSearch: Dispatch<SetStateAction<string>>;
    setResepiSearch: Dispatch<SetStateAction<string>>;
    setSelectedBahan: Dispatch<SetStateAction<string[]>>;
    setSelectedJenisHidangan: Dispatch<SetStateAction<string | undefined>>;
    handleRemoveBahan: (name: string) => void;
    handleRemoveAllBahan: () => void;
    handleResetSearchResepi: () => void;
  };
};

export default function SearchResepi({ state, method }: ISearchResepi) {
  return (
    <>
      <Stack direction={{ base: "column", md: "row" }} gap="10" width="full">
        {/* resepi name */}
        <Box width={{ base: "full", md: "2/5" }}>
          <SearchResepiByName
            searchResepiInput={state.searchResepiInput}
            resepiSearch={state.resepiSearch}
            setResepiSearch={method.setResepiSearch}
          />
        </Box>
        {/* Dropdown jenis hidangan */}
        <Box width={{ base: "full", md: "1/5" }}>
          <SelectJenisHidangan
            selectedJenisHidangan={state.selectedJenisHidangan}
            setSelectedJenisHidangan={method.setSelectedJenisHidangan}
          />
        </Box>

        <PopoverBahanBahan
          bahanSearch={state.bahanSearch}
          selectedBahan={state.selectedBahan}
          isBahanLoading={state.isBahanLoading}
          bahanBahan={state.bahanBahan}
          searchInputRef={state.searchBahanInput}
          setBahanSearch={method.setBahanSearch}
          setSelectedBahan={method.setSelectedBahan}
          handleRemoveAllBahan={method.handleRemoveAllBahan}
          handleRemoveBahan={method.handleRemoveBahan}
        />
      </Stack>
      <HStack justifyContent="flex-start">
        <Button onClick={method.handleResetSearchResepi}>Reset</Button>
      </HStack>
    </>
  );
}

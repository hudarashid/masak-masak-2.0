import { HStack, Input } from "@chakra-ui/react";
import { FiSearch } from "react-icons/fi";

import { InputGroup } from "@/components/ui/input-group";

import { Field } from "@/components/ui/field";
import { RefObject, SetStateAction } from "react";

type ISearchResepiByName = {
  searchResepiInput: RefObject<HTMLInputElement>;
  setResepiSearch: (value: SetStateAction<string>) => void;
  resepiSearch: string;
};

export default function SearchResepiByName({
  searchResepiInput,
  resepiSearch,
  setResepiSearch,
}: ISearchResepiByName) {
  return (
    <Field
      label={
        <HStack>
          <FiSearch />
          Cari Resepi
        </HStack>
      }
    >
      <HStack width="full">
        <InputGroup
          flex="1"
          startElement={<FiSearch />}
          textOverflow="ellipsis"
        >
          <Input
            ref={searchResepiInput}
            variant="outline"
            onChange={(e) => setResepiSearch(e.target.value)}
            defaultValue={resepiSearch}
          />
        </InputGroup>
      </HStack>
    </Field>
  );
}

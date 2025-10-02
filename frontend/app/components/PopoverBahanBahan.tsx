import { HStack, Input } from "@chakra-ui/react";
import { Field } from "@/components/ui/field";

import {
  PopoverBody,
  PopoverContent,
  PopoverRoot,
  PopoverTrigger,
  PopoverCloseTrigger,
} from "@/components/ui/popover";
import { FiSearch } from "react-icons/fi";

import { CloseButton } from "@/components/ui/close-button";

import BahanCheckBoxes from "../components/BahanCheckBoxes";
import TagList from "../molecules/TagList";
import ReadonlyInputGroup from "../molecules/ReadOnlyInput";
import { RefObject, SetStateAction } from "react";
import { IBahan } from "../types/resepiTypes";

type IPopoverBahanBahanProps = {
  bahanSearch: string;
  selectedBahan: string[];
  isBahanLoading: boolean;
  bahanBahan: IBahan[];
  searchInputRef: RefObject<HTMLInputElement>;
  setBahanSearch: (value: SetStateAction<string>) => void;
  setSelectedBahan: (value: SetStateAction<string[]>) => void;
  handleRemoveBahan: (name: string) => void;
  handleRemoveAllBahan: () => void;
};

export default function PopoverBahanBahan({
  bahanSearch,
  selectedBahan,
  isBahanLoading,
  bahanBahan,
  searchInputRef,
  setBahanSearch,
  setSelectedBahan,
  handleRemoveBahan,
  handleRemoveAllBahan,
}: IPopoverBahanBahanProps) {
  return (
    <PopoverRoot positioning={{ sameWidth: true }}>
      <PopoverTrigger asChild>
        <Field
          label={
            <HStack>
              <FiSearch />
              Cari Bahan
            </HStack>
          }
        >
          <ReadonlyInputGroup
            value={selectedBahan.join(", ")}
            placeholder="Cari bahan..."
            startElement={<FiSearch />}
            endElement={<CloseButton onClick={handleRemoveAllBahan} />}
          />
        </Field>
      </PopoverTrigger>
      <PopoverContent width="auto">
        <PopoverBody>
          {/* Search input */}
          <Field
            label={
              <HStack>
                <FiSearch />
                Cari Bahan
              </HStack>
            }
          >
            <Input
              placeholder="Cari bahan.."
              variant="subtle"
              onChange={(e) => setBahanSearch(e.target.value)}
              value={bahanSearch}
              ref={searchInputRef}
            />

            {/* Selected tags */}
            <TagList
              items={selectedBahan}
              getLabel={(item) => item}
              onRemove={handleRemoveBahan}
            />
          </Field>

          {/* Checkbox list */}
          <BahanCheckBoxes
            inputValue={selectedBahan}
            onValueChange={(newValue) => setSelectedBahan(newValue)}
            isLoading={isBahanLoading}
            bahanBahan={bahanBahan}
          />
        </PopoverBody>
        <PopoverCloseTrigger />
      </PopoverContent>
    </PopoverRoot>
  );
}

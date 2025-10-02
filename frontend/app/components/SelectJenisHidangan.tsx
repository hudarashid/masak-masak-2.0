import {
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectRoot,
  SelectTrigger,
  SelectValueText,
} from "@/components/ui/select";

import { createListCollection } from "@chakra-ui/react";
import { Dispatch, SetStateAction } from "react";

type ISelectJenisHidangan = {
  selectedJenisHidangan: string | undefined;
  setSelectedJenisHidangan: Dispatch<SetStateAction<string | undefined>>;
};

const jenis_hidangan = createListCollection({
  items: [
    { label: "Kuih-Muih", value: "kuih" },
    { label: "Hidangan Utama", value: "utama" },
    { label: "Lauk", value: "lauk" },
  ],
});

export default function SelectJenisHidangan({
  selectedJenisHidangan,
  setSelectedJenisHidangan,
}: ISelectJenisHidangan) {
  return (
    <SelectRoot
      collection={jenis_hidangan}
      size="sm"
      multiple={false}
      value={selectedJenisHidangan ? [selectedJenisHidangan] : []}
      onValueChange={(details) => {
        // selected dropdown collection
        const selected = Array.isArray(details.value)
          ? details.value[0]
          : details.value;
        setSelectedJenisHidangan(selected || undefined);
      }}
    >
      <SelectLabel>Pilih Hidangan</SelectLabel>
      <SelectTrigger clearable>
        <SelectValueText placeholder="Pilih Hidangan" />
      </SelectTrigger>
      <SelectContent>
        {jenis_hidangan.items.map((hidangan) => (
          <SelectItem item={hidangan} key={hidangan.value}>
            {hidangan.label}
          </SelectItem>
        ))}
      </SelectContent>
    </SelectRoot>
  );
}

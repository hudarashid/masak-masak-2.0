import { IBahan } from "@/app/types/resepiTypes";
import { CheckboxGroup, Fieldset, ScrollArea } from "@chakra-ui/react";
import { SetStateAction } from "react";
import GridCheckBoxes from "../molecules/GridCheckBoxes";

type IBahanCheckBoxes = {
  inputValue: string[];
  onValueChange: (value: SetStateAction<string[]>) => void;
  isLoading: boolean;
  bahanBahan: IBahan[];
};

export default function BahanCheckBoxes(props: IBahanCheckBoxes) {
  return (
    <Fieldset.Root>
      <CheckboxGroup
        value={props.inputValue}
        onValueChange={(newValue) => props.onValueChange(newValue)}
        name="bahan"
      >
        <Fieldset.Content className="max-h-64 overflow-y-auto grid grid-cols-2 gap-2 p-2">
          {props.isLoading && <p>Loading…</p>}
          <ScrollArea.Root height="24rem" variant="hover">
            <ScrollArea.Viewport>
              <ScrollArea.Content paddingEnd="3" textStyle="sm">
                <GridCheckBoxes<IBahan>
                  items={props.bahanBahan}
                  getLabel={(bahanBahan) => bahanBahan.name}
                  getValue={(bahanBahan) => bahanBahan.name}
                />
              </ScrollArea.Content>
            </ScrollArea.Viewport>
            <ScrollArea.Scrollbar />
          </ScrollArea.Root>
        </Fieldset.Content>
      </CheckboxGroup>
    </Fieldset.Root>
  );
}

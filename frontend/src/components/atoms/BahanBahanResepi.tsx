import { IResepi } from "@/app/types/resepiTypes";
import { CheckboxCard } from "@/components/ui/checkbox-card";
import { CheckboxGroup, For, SimpleGrid, Text } from "@chakra-ui/react";

type IBahanBahanResepi = {
  data: IResepi;
  formatLabel(name: string, optional: boolean): string;
  formatSukatan(sukatan: string, jenisSukatan: string): string | null;
};

export default function BahanBahanResepi(props: IBahanBahanResepi) {
  return (
    <CheckboxGroup defaultValue={["next"]}>
      <Text textStyle="2xl" fontWeight="medium" color="orange">
        Bahan - Bahan
      </Text>
      <SimpleGrid minChildWidth="3xs" columnGap="2" rowGap="4">
        <For each={props.data.sukatan_bahan_resepi}>
          {(item, index) => (
            <CheckboxCard
              label={props.formatLabel(item.bahan, item.optional)}
              description={
                item.sukatan && item.jenis_sukatan
                  ? props.formatSukatan(item.sukatan, item.jenis_sukatan)
                  : null
              }
              key={index}
              value={item.bahan}
            />
          )}
        </For>
      </SimpleGrid>
    </CheckboxGroup>
  );
}

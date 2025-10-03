import { Grid } from "@chakra-ui/react";
import { Checkbox } from "@/components/ui/checkbox";

type GridCheckBoxesProps<T> = {
  items: T[];
  getLabel: (item: T) => string;
  getValue: (item: T) => string;
};

export default function GridCheckBoxes<T>({
  items,
  getLabel,
  getValue,
}: GridCheckBoxesProps<T>) {
  return (
    <Grid
      templateColumns={{
        base: "repeat(1, 1fr)", // mobile
        md: "repeat(2, 1fr)", // tablet
        lg: "repeat(4, 1fr)", // desktop
      }}
      gap={6}
    >
      {items.map((item) => {
        const label = getLabel(item);
        const value = getValue(item);

        return (
          <Checkbox key={value} value={value}>
            {label}
          </Checkbox>
        );
      })}
    </Grid>
  );
}

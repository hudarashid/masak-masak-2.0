import { Container } from "@chakra-ui/react";
import { Tag } from "@/components/ui/tag";

type TagListProps<T> = {
  items: T[];
  onRemove: (item: T) => void;
  getLabel: (item: T) => string;
  getKey?: (item: T) => string | number; // optional, default = label
};

export default function TagList<T>({
  items,
  onRemove,
  getLabel,
  getKey = (item) => getLabel(item), // fallback to label
}: TagListProps<T>) {
  return (
    <Container fluid marginTop="1.5" marginBottom="3" padding="0">
      {items.map((item) => {
        const label = getLabel(item);
        const key = getKey(item);

        return (
          <Tag
            key={key}
            maxW="200px"
            size="lg"
            rounded="full"
            variant="solid"
            closable
            onClose={() => onRemove(item)}
          >
            {label}
          </Tag>
        );
      })}
    </Container>
  );
}

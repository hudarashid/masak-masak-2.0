import { HStack, Input, InputGroup } from "@chakra-ui/react";
import { ReactNode } from "react";

type ReadonlyInputGroupProps = {
  value?: string;
  placeholder?: string;
  startElement?: ReactNode;
  endElement?: ReactNode;
};

export default function ReadonlyInputGroup({
  value,
  placeholder,
  startElement,
  endElement,
}: ReadonlyInputGroupProps) {
  return (
    <HStack width="full">
      <InputGroup
        flex="1"
        startElement={startElement}
        endElement={endElement}
        textOverflow="ellipsis"
      >
        <Input
          readOnly
          textOverflow="ellipsis"
          value={value}
          placeholder={placeholder}
        />
      </InputGroup>
    </HStack>
  );
}

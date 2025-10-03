import { IResepi } from "@/app/types/resepiTypes";
import { Box, Center, VStack, Link as ChakraLink } from "@chakra-ui/react";

type IResepiHeader = {
  data: IResepi;
};

export default function ResepiHeader(props: IResepiHeader) {
  return (
    <Center bg="bg.muted">
      <VStack>
        <Box textStyle="4xl">{props.data.name}</Box>
        <Box>
          By:{" "}
          {props.data.punca_url ? (
            <ChakraLink
              variant="underline"
              href={props.data.punca_url}
              colorPalette="orange"
              target="_blank"
              rel="noopener noreferrer"
            >
              {props.data.punca?.name}
            </ChakraLink>
          ) : (
            <span>{props.data.punca?.name}</span>
          )}
        </Box>
      </VStack>
    </Center>
  );
}

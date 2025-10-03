"use client";

import { Heading, Text, Stack, Box } from "@chakra-ui/react";

import { useSearchResepi } from "@/src/hooks/useSearchResepi";
import SearchResepi from "@/src/components/atoms/SearchResepi";
import SenaraiResepi from "@/src/components/atoms/SenaraiResepi";

export default function Home() {
  const { state, method } = useSearchResepi();

  return (
    <>
      {/* HEADER */}
      <Box mx="8" my="8" borderRadius="xl" padding="2">
        <Heading fontFamily="mono" size="3xl" mx="3">
          Masak-Masak 🍳
        </Heading>
        <Heading fontStyle="italic" fontFamily="mono" size="xl" mx="3">
          A minimalist hub for exploring top Malaysian recipes.
        </Heading>
      </Box>

      <Stack bg="bg.muted" mx="8" my="8" borderRadius="xl" padding="4" gap="8">
        <SearchResepi state={state} method={method} />

        <Text textStyle="2xl" fontWeight="medium">
          Resepi
        </Text>

        <Stack gap="4" direction="row" wrap="wrap">
          <SenaraiResepi
            resepiList={state.resepiData}
            isLoading={state.isResepiLoading}
          />
        </Stack>
        {/* TODO: to make pagination if count > 50 */}
        {/* <PaginationRoot
          count={senarai_resepi.count}
          pageSize={senarai_resepi.items.length}
          defaultPage={1}
          variant="solid"
          onPageChange={(e) => handlePage(e.page)}
        >
          <Group attached>
            <PaginationPrevTrigger />
            <PaginationItems />
            <PaginationNextTrigger />
          </Group>
        </PaginationRoot> */}
      </Stack>
    </>
  );
}

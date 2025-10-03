"use client";

import { Stack, SkeletonText, Box } from "@chakra-ui/react";

export default function ResepiLoading() {
  return (
    <>
      <Stack bg="bg.muted" mx="8" my="8" borderRadius="xl" padding="4" gap="8">
        <Box>
          <SkeletonText noOfLines={1} height="5em" />
        </Box>
        <SkeletonText noOfLines={3} gap="4" />
      </Stack>
    </>
  );
}

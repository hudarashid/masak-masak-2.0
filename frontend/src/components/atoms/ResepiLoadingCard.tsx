"use client";

import { Stack, SkeletonText } from "@chakra-ui/react";
import { Card } from "@chakra-ui/react";

type ResepiLoadingCardProps = {
  count?: number;
};

export default function ResepiLoadingCard({
  count = 1,
}: ResepiLoadingCardProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <Card.Root key={i} size="sm" width="320px">
          <Card.Body gap="3">
            <Stack flex="1">
              <SkeletonText height="5" width="80%" noOfLines={3} gap="4" />
            </Stack>
            <Card.Footer justifyContent="flex-end"></Card.Footer>
          </Card.Body>
        </Card.Root>
      ))}
    </>
  );
}

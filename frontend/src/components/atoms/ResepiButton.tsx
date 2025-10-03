"use client";

// import { Button } from "@chakra-ui/react";
import { Button } from "@/components/ui/button";

import { useRouter } from "next/navigation";

type ResepiButton = {
  id: number;
};

export default function ResepiButton({ id }: ResepiButton) {
  // TODO: this could move to hook
  const router = useRouter();
  function handleClick() {
    router.push(`/resepi/${id}`);
  }
  return (
    <Button colorPalette="orange" variant="subtle" onClick={handleClick}>
      Tengok resepi
    </Button>
  );
}

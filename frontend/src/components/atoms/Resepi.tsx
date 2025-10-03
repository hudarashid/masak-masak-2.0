"use client";

import { IResepi } from "@/app/types/resepiTypes";
import ResepiButton from "./ResepiButton";
import { Card } from "@chakra-ui/react";

export default function Resepi({ id, name, jenis_hidangan }: IResepi) {
  return (
    <>
      <Card.Root size="sm" width="320px">
        <Card.Body gap="3">
          <Card.Title mt="2">{name}</Card.Title>
          <Card.Description>{jenis_hidangan}</Card.Description>
          <Card.Footer justifyContent="flex-end">
            <ResepiButton id={id} />
          </Card.Footer>
        </Card.Body>
      </Card.Root>
    </>
  );
}

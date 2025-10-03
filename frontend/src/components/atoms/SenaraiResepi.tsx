"use client";

import { Text } from "@chakra-ui/react";

import Resepi from "./Resepi";
import ResepiLoadingCard from "./ResepiLoadingCard";
import { ISenaraiResepi } from "@/app/types/resepiTypes";

type ISenaraiResepiProp = {
  resepiList: ISenaraiResepi;
  isLoading: boolean;
};

export default function SenaraiResepi({
  resepiList,
  isLoading,
}: ISenaraiResepiProp) {
  if (isLoading) {
    return <ResepiLoadingCard count={6} />;
  }

  if (resepiList.count === 0) {
    return <Text>Tiada resepi dijumpai.</Text>;
  }

  return (
    <>
      {resepiList.items.map(({ id, name, jenis_hidangan }) => (
        <Resepi key={id} id={id} name={name} jenis_hidangan={jenis_hidangan} />
      ))}
    </>
  );
}

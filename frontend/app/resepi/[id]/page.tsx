"use client";

// refactor this into smaller component

//single resepi page
import { useParams, useRouter } from "next/navigation";
import { formatSukatan, formatLabel } from "@/src/utils/formatSukatan";
import { Stack, Text } from "@chakra-ui/react";

import BackLink from "@/app/components/BackLink";
import { useGetResepiById } from "@/src/hooks/useGetResepiById";
import BahanBahanResepi from "@/app/components/BahanBahanResepi";
import LangkahLangkahResepi from "@/app/components/LangkahLangkahResepi";
import ResepiHeader from "@/app/components/ResepiHeader";
import { useEffect } from "react";
import { showToaster } from "@/src/utils/showToaster";
import ResepiLoading from "@/app/components/ResepiLoading";

export default function Resepi() {
  const params = useParams<{ id: string }>();
  const id = Number(params.id);

  const { data, isFetching, isError, error, status } = useGetResepiById(id);
  const router = useRouter();

  useEffect(() => {
    if (isError && error instanceof Error) {
      // Schedule toast after render
      setTimeout(() => {
        showToaster({
          title: "Tiada resepi",
          description: error.message,
          type: "error",
        });
      }, 0);

      // Navigate back
      router.push(`/`);
    }
  }, [isError, error]);

  if (isFetching) {
    return <ResepiLoading />;
  }
  if (status === "success") {
    return (
      <>
        <Stack
          bg="bg.muted"
          mx="8"
          my="8"
          borderRadius="xl"
          padding="4"
          gap="8"
        >
          <BackLink>Kembali</BackLink>
          <ResepiHeader data={data} />

          {/* To be render jenis diet (vege,vegetarian) later, with some logo? */}
          <Text>Jenis Hidangan: {data.jenis_hidangan}</Text>
          <Text>Saiz Hidangan: {data.saiz_hidangan} orang makan</Text>

          <BahanBahanResepi
            data={data}
            formatLabel={formatLabel}
            formatSukatan={formatSukatan}
          />

          <LangkahLangkahResepi data={data} />
        </Stack>
      </>
    );
  }
}

import { IResepi } from "@/app/types/resepiTypes";
import { CheckboxCard } from "@/components/ui/checkbox-card";
import { Box, CheckboxGroup, SimpleGrid, Text } from "@chakra-ui/react";

type ILangkahLangkahResepi = {
  data: IResepi;
};

export default function LangkahLangkahResepi(props: ILangkahLangkahResepi) {
  return (
    <CheckboxGroup defaultValue={["next"]}>
      <Text textStyle="2xl" fontWeight="medium" color="orange">
        Langkah-langkah:
      </Text>
      <SimpleGrid columnGap="2" rowGap="4">
        {props.data.langkah_langkah?.map((langkah, langkahIndex) => (
          <Box key={langkahIndex}>
            <Text fontWeight="bold" mb="2">
              {langkah.title}
            </Text>
            <SimpleGrid columnGap="2" rowGap="2">
              {langkah.description.map((desc, descIndex) => (
                <CheckboxCard
                  variant="outline"
                  label={`${descIndex + 1}. ${desc}`}
                  key={`${langkahIndex}-${descIndex}`}
                  value={desc}
                />
              ))}
            </SimpleGrid>
          </Box>
        ))}
      </SimpleGrid>
    </CheckboxGroup>
  );
}

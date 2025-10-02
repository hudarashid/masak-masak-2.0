import { toaster } from "@/src/components/ui/toaster";
import extractStatusCode from "./extractStatusCode";

type IToasterProp = {
  title: string;
  description: string;
  type: string;
};

export function showToaster({ title, description, type }: IToasterProp) {
  const statusCode = extractStatusCode(description);

  if (statusCode === 404) {
    // add condition to check the type (Resepi, SenaraiResepi)
    toaster.create({
      title,
      description: "Tiada resepi dijumpai", // refactor to be dynamic
      type,
      closable: true,
    });
  }
}

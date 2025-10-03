"use client";

import {
  Center,
  ChakraProvider,
  Container,
  defaultSystem,
} from "@chakra-ui/react";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import Footer from "@/src/components/atoms/Footer";

export default function RootLayout(props: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <>
      <ChakraProvider value={defaultSystem}>
        <ThemeProvider attribute="class" disableTransitionOnChange>
          <QueryClientProvider client={queryClient}>
            <Toaster />
            <Container paddingBottom="2.5rem">{props.children}</Container>
            <Center position="absolute" bottom="0" width="100%" height="2.5rem">
              <Footer />
            </Center>
          </QueryClientProvider>
        </ThemeProvider>
      </ChakraProvider>
    </>
  );
}

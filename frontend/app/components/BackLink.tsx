"use client";

import { FaArrowLeft } from "react-icons/fa6";
import { Icon, Link } from "@chakra-ui/react";
import { useRouter } from "next/navigation";

function BackLink({
  className,
  children,
}: React.PropsWithChildren<{
  className?: string;
}>) {
  const router = useRouter();
  return (
    <Link
      variant="underline"
      className={className}
      onClick={() => router.push("/")}
    >
      <Icon fontSize="2xl" color="yellow.700">
        <FaArrowLeft />
      </Icon>
      {children}
    </Link>
  );
}

export default BackLink;

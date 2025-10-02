"use client";

import { FaLinkedin } from "react-icons/fa";
import { FaSquareGithub } from "react-icons/fa6";
import { TbWorldLongitude } from "react-icons/tb";

import { Center, Link, Text } from "@chakra-ui/react";

export default function Footer() {
  const d = new Date();
  const year = d.getFullYear();
  return (
    <>
      <Center padding="2" inline gap="4">
        <Text textStyle="sm">Ⓒ {year} Huda Rashid</Text>
        <Link href="https://www.hudarashid.com/" target="_blank">
          <TbWorldLongitude />
        </Link>
        <Link
          href="https://www.linkedin.com/in/huda-rashid-0843aa146/"
          target="_blank"
        >
          <FaLinkedin />
        </Link>
        <Link href="https://github.com/hudarashid" target="_blank">
          <FaSquareGithub />
        </Link>
      </Center>
    </>
  );
}

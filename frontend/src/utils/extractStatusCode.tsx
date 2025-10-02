export default function extractStatusCode(
  errorMsg: string
): number | undefined {
  const match = errorMsg.match(/:\s*(\d+)/);
  return match ? Number(match[1]) : undefined;
}

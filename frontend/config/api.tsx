// Common fetch function to handle base URL and headers
export async function fetchMasakMasakApi<T>(endpoint: string): Promise<T> {
  const baseUrl = process.env.NEXT_PUBLIC_MASAK_MASAK_BASE_API_URL;
  const apiKey = process.env.NEXT_PUBLIC_MASAK_MASAK_API_KEY;

  const res = await fetch(`${baseUrl}${endpoint}`, {
    headers: {
      "X-API-Key": apiKey || "", // Default to empty string if not found
    },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch from ${endpoint}: ${res.statusText}`);
  }

  const data = await res.json();
  return data as T;
}

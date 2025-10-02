type Primitive = string | number | boolean;
type QueryValue = Primitive | Primitive[] | null | undefined;
export type QueryParams = Record<string, QueryValue>;

export type RequestOptions<Q extends QueryParams = QueryParams> = Omit<
  RequestInit,
  "headers"
> & {
  headers?: HeadersInit;
  query?: Q;
};

function buildQueryString(query?: QueryParams): string {
  if (!query) return "";
  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value === undefined || value === null) return;

    if (Array.isArray(value)) {
      value.forEach((v) => params.append(key, String(v)));
    } else {
      params.append(key, String(value));
    }
  });

  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

export async function clientFetch<
  TResponse,
  Q extends QueryParams = QueryParams,
>(endpoint: string, options: RequestOptions<Q> = {}): Promise<TResponse> {
  const queryString = buildQueryString(options.query);

  const res = await fetch(`/api/proxy${endpoint}${queryString}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
    },
  });

  if (!res.ok) {
    throw new Error(`Client fetch error: ${res.status} ${res.statusText}`);
  }

  return res.json() as Promise<TResponse>;
}

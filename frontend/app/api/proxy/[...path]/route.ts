import { NextRequest, NextResponse } from "next/server";

const BASE_URL = process.env.MASAK_MASAK_BASE_API_URL!;
const API_KEY = process.env.MASAK_MASAK_API_KEY!;

// Utility to forward requests with any method
async function forwardRequest(
  req: NextRequest,
  method: string,
  path: string[]
) {
  // Preserve search params
  const url = `${BASE_URL}/${path.join("/")}${req.nextUrl.search}`;

  const init: RequestInit = {
    method,
    headers: {
      "X-API-Key": API_KEY,
      // forward content-type from client (for POST/PUT requests)
      "Content-Type": req.headers.get("content-type") ?? "application/json",
    },
  };

  // Attach body if request method supports it
  if (["POST", "PUT", "PATCH"].includes(method)) {
    init.body = await req.text();
  }

  const res = await fetch(url, init);
  const contentType = res.headers.get("content-type");

  // Return JSON or text depending on backend response
  if (contentType?.includes("application/json")) {
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } else {
    const text = await res.text();
    return new NextResponse(text, { status: res.status });
  }
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params;
  return forwardRequest(req, "GET", path);
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params;
  return forwardRequest(req, "POST", path);
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params;
  return forwardRequest(req, "PUT", path);
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params;
  return forwardRequest(req, "DELETE", path);
}

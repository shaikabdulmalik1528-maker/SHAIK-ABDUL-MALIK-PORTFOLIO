import { NextResponse } from "next/server";
import { fetchGitHubShowcase } from "@/lib/github";

export async function GET() {
  const data = await fetchGitHubShowcase();
  return NextResponse.json(data);
}


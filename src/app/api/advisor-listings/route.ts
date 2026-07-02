import { NextResponse } from "next/server";

import { getAdvisorListings } from "@/server/advisorService";

export const dynamic = "force-dynamic";

export async function GET() {
  const advisors = getAdvisorListings();

  return NextResponse.json(advisors);
}

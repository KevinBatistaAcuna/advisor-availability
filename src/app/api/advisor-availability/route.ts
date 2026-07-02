import { NextRequest, NextResponse } from "next/server";

import {
  findAdvisorAvailability,
  getAdvisorAvailabilities,
} from "@/server/advisorService";

export const dynamic = "force-dynamic";

function parseAdvisorIds(idsParam: string): number[] {
  return idsParam
    .split(",")
    .map((value) => value.trim())
    .filter((value) => value.length > 0)
    .map((value) => Number(value))
    .filter((id) => Number.isFinite(id));
}

export async function GET(request: NextRequest) {
  const idParam = request.nextUrl.searchParams.get("id");
  const idsParam = request.nextUrl.searchParams.get("ids");

  if (idParam !== null) {
    const advisorId = Number(idParam);

    if (!Number.isFinite(advisorId)) {
      return NextResponse.json(
        { message: "Query parameter 'id' must be a number." },
        { status: 400 }
      );
    }

    const availability = findAdvisorAvailability(advisorId);

    if (!availability) {
      return NextResponse.json(
        { message: `Advisor with id ${advisorId} was not found.` },
        { status: 404 }
      );
    }

    return NextResponse.json(availability);
  }

  if (idsParam !== null) {
    const advisorIds = parseAdvisorIds(idsParam);

    if (advisorIds.length === 0) {
      return NextResponse.json(
        { message: "Query parameter 'ids' must contain at least one id." },
        { status: 400 }
      );
    }

    return NextResponse.json(getAdvisorAvailabilities(advisorIds));
  }

  return NextResponse.json(getAdvisorAvailabilities());
}

import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";

import { GET } from "@/app/api/advisor-availability/route";

function createRequest(path: string) {
  return new NextRequest(new URL(path, "http://localhost:3000"));
}

describe("GET /api/advisor-availability", () => {
  it("returns 400 when id is not a number", async () => {
    const response = await GET(
      createRequest("/api/advisor-availability?id=not-a-number")
    );

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      message: "Query parameter 'id' must be a number.",
    });
  });

  it("returns 404 when the advisor does not exist", async () => {
    const response = await GET(
      createRequest("/api/advisor-availability?id=999")
    );

    expect(response.status).toBe(404);
    await expect(response.json()).resolves.toEqual({
      message: "Advisor with id 999 was not found.",
    });
  });

  it("returns availability for a valid advisor id", async () => {
    const response = await GET(createRequest("/api/advisor-availability?id=1"));

    expect(response.status).toBe(200);

    const body = await response.json();

    expect(body).toMatchObject({
      id: 1,
      callAvailability: expect.stringMatching(/^(now|later)$/),
      chatAvailability: expect.stringMatching(/^(now|later)$/),
    });
  });

  it("returns 400 when ids is empty", async () => {
    const response = await GET(
      createRequest("/api/advisor-availability?ids=")
    );

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      message: "Query parameter 'ids' must contain at least one id.",
    });
  });

  it("returns batch availability for valid ids", async () => {
    const response = await GET(
      createRequest("/api/advisor-availability?ids=1,2")
    );

    expect(response.status).toBe(200);

    const body = await response.json();

    expect(body).toHaveLength(2);
    expect(body.map((item: { id: number }) => item.id)).toEqual([1, 2]);
  });

  it("returns all advisor availability when no query params are provided", async () => {
    const response = await GET(createRequest("/api/advisor-availability"));

    expect(response.status).toBe(200);

    const body = await response.json();

    expect(body).toHaveLength(10);
  });
});

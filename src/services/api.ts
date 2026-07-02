import type { Advisor, AdvisorAvailability } from "@/types/advisor";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

function buildApiUrl(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${API_BASE_URL}${normalizedPath}`;
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Request failed (${response.status}) for ${url}`);
  }

  return response.json() as Promise<T>;
}

export async function fetchAdvisorListings(): Promise<Advisor[]> {
  return fetchJson<Advisor[]>(buildApiUrl("/api/advisor-listings"));
}

export async function fetchAdvisorAvailabilities(
  ids?: number[]
): Promise<AdvisorAvailability[]> {
  const query = ids?.length ? `?ids=${ids.join(",")}` : "";

  return fetchJson<AdvisorAvailability[]>(
    buildApiUrl(`/api/advisor-availability${query}`)
  );
}

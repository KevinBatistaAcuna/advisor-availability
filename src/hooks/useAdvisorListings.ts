"use client";

import { useQuery } from "@tanstack/react-query";

import { fetchAdvisorListings } from "@/services/api";

export function useAdvisorListings() {
  const query = useQuery({
    queryKey: ["advisor-listings"],
    queryFn: fetchAdvisorListings,
  });

  return {
    advisors: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
  };
}

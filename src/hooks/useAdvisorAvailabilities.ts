"use client";

import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

import { ADVISOR_AVAILABILITY_INTERVAL_MS } from "@/constants/availability";
import { fetchAdvisorAvailabilities } from "@/services/api";
import type { Advisor, AdvisorAvailability } from "@/types/advisor";

function toAvailabilityMap(
  advisors: Advisor[]
): Record<number, AdvisorAvailability> {
  return Object.fromEntries(
    advisors.map((advisor) => [
      advisor.id,
      {
        id: advisor.id,
        callAvailability: advisor.callAvailability,
        chatAvailability: advisor.chatAvailability,
      },
    ])
  );
}

export function useAdvisorAvailabilities(advisors: Advisor[]) {
  const advisorIds = useMemo(
    () => advisors.map((advisor) => advisor.id),
    [advisors]
  );

  const placeholderData = useMemo(
    () => toAvailabilityMap(advisors),
    [advisors]
  );

  const query = useQuery({
    queryKey: ["advisor-availabilities", advisorIds],
    queryFn: async () => {
      const availabilities = await fetchAdvisorAvailabilities(advisorIds);

      return Object.fromEntries(
        availabilities.map((availability) => [availability.id, availability])
      ) as Record<number, AdvisorAvailability>;
    },
    enabled: advisorIds.length > 0,
    placeholderData,
    refetchInterval: ADVISOR_AVAILABILITY_INTERVAL_MS,
  });

  return {
    availabilityById: query.data ?? placeholderData,
    isRefreshing: query.isFetching && !query.isLoading,
    isAvailabilityError: query.isError,
    availabilityError: query.error,
  };
}

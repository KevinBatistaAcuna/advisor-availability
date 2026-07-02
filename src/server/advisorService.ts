import { ADVISOR_AVAILABILITY_INTERVAL_MS } from "@/constants/availability";
import { ADVISOR_SEED_DATA } from "@/server/data/advisors";
import type { Advisor, AdvisorAvailability } from "@/types/advisor";

const INITIAL_AVAILABILITY: Record<number, AdvisorAvailability> = {
  1: { id: 1, callAvailability: "now", chatAvailability: "later" },
  2: { id: 2, callAvailability: "now", chatAvailability: "later" },
  3: { id: 3, callAvailability: "now", chatAvailability: "later" },
  4: { id: 4, callAvailability: "now", chatAvailability: "now" },
  5: { id: 5, callAvailability: "later", chatAvailability: "now" },
  6: { id: 6, callAvailability: "now", chatAvailability: "now" },
  7: { id: 7, callAvailability: "later", chatAvailability: "later" },
  8: { id: 8, callAvailability: "now", chatAvailability: "later" },
  9: { id: 9, callAvailability: "later", chatAvailability: "now" },
  10: { id: 10, callAvailability: "now", chatAvailability: "now" },
};

const ROTATION_PATTERNS: AdvisorAvailability[] = [
  { id: 0, callAvailability: "later", chatAvailability: "now" },
  { id: 0, callAvailability: "now", chatAvailability: "now" },
  { id: 0, callAvailability: "later", chatAvailability: "later" },
  { id: 0, callAvailability: "now", chatAvailability: "later" },
];

function getAvailabilityWindow(): number {
  return Math.floor(Date.now() / ADVISOR_AVAILABILITY_INTERVAL_MS);
}

export function getAdvisorAvailability(advisorId: number): AdvisorAvailability {
  const window = getAvailabilityWindow();

  if (window % 2 === 0) {
    return (
      INITIAL_AVAILABILITY[advisorId] ?? {
        id: advisorId,
        callAvailability: "later",
        chatAvailability: "later",
      }
    );
  }

  const pattern =
    ROTATION_PATTERNS[(advisorId + window) % ROTATION_PATTERNS.length];

  return {
    id: advisorId,
    callAvailability: pattern.callAvailability,
    chatAvailability: pattern.chatAvailability,
  };
}

export function getAdvisorListings(): Advisor[] {
  return ADVISOR_SEED_DATA.map((advisor) => {
    const availability = getAdvisorAvailability(advisor.id);

    return {
      ...advisor,
      callAvailability: availability.callAvailability,
      chatAvailability: availability.chatAvailability,
    };
  });
}

export function findAdvisorAvailability(
  advisorId: number
): AdvisorAvailability | null {
  const exists = ADVISOR_SEED_DATA.some((advisor) => advisor.id === advisorId);

  if (!exists) {
    return null;
  }

  return getAdvisorAvailability(advisorId);
}

export function getAdvisorAvailabilities(
  advisorIds?: number[]
): AdvisorAvailability[] {
  const ids =
    advisorIds ??
    ADVISOR_SEED_DATA.map((advisor) => advisor.id);

  return ids
    .map((id) => findAdvisorAvailability(id))
    .filter((availability): availability is AdvisorAvailability => {
      return availability !== null;
    });
}

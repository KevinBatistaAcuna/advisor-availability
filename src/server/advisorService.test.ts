import { afterEach, describe, expect, it, vi } from "vitest";

import { ADVISOR_AVAILABILITY_INTERVAL_MS } from "@/constants/availability";
import {
  findAdvisorAvailability,
  getAdvisorAvailability,
  getAdvisorAvailabilities,
  getAdvisorListings,
} from "@/server/advisorService";

function mockAvailabilityWindow(window: number) {
  vi.spyOn(Date, "now").mockReturnValue(
    window * ADVISOR_AVAILABILITY_INTERVAL_MS
  );
}

describe("advisorService", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("getAdvisorAvailability", () => {
    it("returns the initial availability on even windows", () => {
      mockAvailabilityWindow(0);

      expect(getAdvisorAvailability(1)).toEqual({
        id: 1,
        callAvailability: "now",
        chatAvailability: "later",
      });

      expect(getAdvisorAvailability(4)).toEqual({
        id: 4,
        callAvailability: "now",
        chatAvailability: "now",
      });
    });

    it("returns a rotated availability pattern on odd windows", () => {
      mockAvailabilityWindow(1);

      expect(getAdvisorAvailability(1)).toEqual({
        id: 1,
        callAvailability: "later",
        chatAvailability: "later",
      });
    });

    it("defaults unknown advisors to unavailable on even windows", () => {
      mockAvailabilityWindow(0);

      expect(getAdvisorAvailability(999)).toEqual({
        id: 999,
        callAvailability: "later",
        chatAvailability: "later",
      });
    });
  });

  describe("findAdvisorAvailability", () => {
    it("returns null for advisors that do not exist in seed data", () => {
      mockAvailabilityWindow(0);

      expect(findAdvisorAvailability(999)).toBeNull();
    });

    it("returns availability for known advisors", () => {
      mockAvailabilityWindow(0);

      expect(findAdvisorAvailability(2)).toEqual({
        id: 2,
        callAvailability: "now",
        chatAvailability: "later",
      });
    });
  });

  describe("getAdvisorAvailabilities", () => {
    it("returns only known advisors when filtering by ids", () => {
      mockAvailabilityWindow(0);

      const availabilities = getAdvisorAvailabilities([1, 999, 3]);

      expect(availabilities).toHaveLength(2);
      expect(availabilities.map((availability) => availability.id)).toEqual([
        1, 3,
      ]);
    });

    it("returns all advisors when ids are omitted", () => {
      mockAvailabilityWindow(0);

      expect(getAdvisorAvailabilities()).toHaveLength(10);
    });
  });

  describe("getAdvisorListings", () => {
    it("merges seed data with the current availability", () => {
      mockAvailabilityWindow(0);

      const listings = getAdvisorListings();

      expect(listings).toHaveLength(10);
      expect(listings[0]).toMatchObject({
        id: 1,
        name: "Advisor Laura",
        callAvailability: "now",
        chatAvailability: "later",
      });
    });
  });
});

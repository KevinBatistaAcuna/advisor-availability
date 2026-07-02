export type AvailabilityStatus = "now" | "later";

export type Advisor = {
  id: number;
  name: string;
  imageUrl: string;
  pricePerMinute: number;
  callAvailability: AvailabilityStatus;
  chatAvailability: AvailabilityStatus;
};

export type AdvisorAvailability = {
  id: number;
  callAvailability: AvailabilityStatus;
  chatAvailability: AvailabilityStatus;
};

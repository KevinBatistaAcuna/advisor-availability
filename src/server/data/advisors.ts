import type { Advisor } from "@/types/advisor";

export const ADVISOR_SEED_DATA: Omit<
  Advisor,
  "callAvailability" | "chatAvailability"
>[] = [
  {
    id: 1,
    name: "Advisor Laura",
    imageUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    pricePerMinute: 4.99,
  },
  {
    id: 2,
    name: "Miss Elisabeth",
    imageUrl:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
    pricePerMinute: 7.99,
  },
  {
    id: 3,
    name: "Advisor Jada",
    imageUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop",
    pricePerMinute: 2.49,
  },
  {
    id: 4,
    name: "RexFrederick",
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    pricePerMinute: 4.25,
  },
  {
    id: 5,
    name: "Advisor Maya",
    imageUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop",
    pricePerMinute: 5.49,
  },
  {
    id: 6,
    name: "Spirit Guide Noah",
    imageUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
    pricePerMinute: 3.75,
  },
  {
    id: 7,
    name: "Madame Celeste",
    imageUrl:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop",
    pricePerMinute: 6.99,
  },
  {
    id: 8,
    name: "Advisor Marcus",
    imageUrl:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
    pricePerMinute: 3.29,
  },
  {
    id: 9,
    name: "Miss Sophia",
    imageUrl:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&h=200&fit=crop",
    pricePerMinute: 8.49,
  },
  {
    id: 10,
    name: "Advisor Daniel",
    imageUrl:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop",
    pricePerMinute: 4.75,
  },
];

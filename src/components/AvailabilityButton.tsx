"use client";

import PhoneIcon from "@mui/icons-material/Phone";
import ChatBubbleOutlinedIcon from "@mui/icons-material/ChatBubbleOutlined";
import { Button } from "@mui/material";

import type { AvailabilityStatus } from "@/types/advisor";

type AvailabilityButtonProps = {
  channel: "call" | "chat";
  availability: AvailabilityStatus;
  onAction?: () => void;
};

const LABELS = {
  call: {
    now: "CALL NOW",
    later: "CALL LATER",
  },
  chat: {
    now: "CHAT NOW",
    later: "CHAT LATER",
  },
} as const;

export function AvailabilityButton({
  channel,
  availability,
  onAction,
}: AvailabilityButtonProps) {
  const isAvailable = availability === "now";
  const label = LABELS[channel][availability];
  const Icon = channel === "call" ? PhoneIcon : ChatBubbleOutlinedIcon;

  return (
    <Button
      fullWidth
      variant="contained"
      color="primary"
      disableElevation
      disabled={!isAvailable}
      startIcon={<Icon />}
      onClick={isAvailable ? onAction : undefined}
      aria-label={label}
      sx={{
        minWidth: 148,
        px: 2,
        py: 1,
        borderRadius: "6px",
        fontWeight: 700,
        fontSize: "0.8rem",
        letterSpacing: 0.3,
        textTransform: "none",
        color: "common.white",
        bgcolor: isAvailable ? "primary.main" : "grey.400",
        "&:hover": {
          bgcolor: isAvailable ? "primary.dark" : "grey.400",
        },
        "&.Mui-disabled": {
          bgcolor: "grey.400",
          color: "common.white",
        },
        "& .MuiButton-startIcon": {
          marginRight: "6px",
        },
      }}
    >
      {label}
    </Button>
  );
}

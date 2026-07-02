"use client";

import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import { Avatar, Stack, Tooltip, Typography } from "@mui/material";

import { AvailabilityButton } from "@/components/AvailabilityButton";
import type { Advisor, AdvisorAvailability } from "@/types/advisor";

type AdvisorListItemProps = {
  advisor: Advisor;
  availability: AdvisorAvailability;
  showAvailabilityWarning?: boolean;
};

export function AdvisorListItem({
  advisor,
  availability,
  showAvailabilityWarning = false,
}: AdvisorListItemProps) {
  const handleCall = () => {
    window.alert(`Calling ${advisor.name}...`);
  };

  const handleChat = () => {
    window.alert(`Starting chat with ${advisor.name}...`);
  };

  return (
    <Stack
      direction={{ xs: "column", md: "row" }}
      spacing={2}
      sx={{
        alignItems: { xs: "flex-start", md: "center" },
        justifyContent: "space-between",
        py: 2.5,
      }}
    >
      <Stack direction="row" spacing={2} sx={{ alignItems: "center", flex: 1 }}>
        <Avatar
          src={advisor.imageUrl}
          alt={advisor.name}
          sx={{ width: 64, height: 64 }}
        />
        <Typography
          component="h2"
          sx={{
            color: "primary.main",
            fontSize: "1.35rem",
            fontWeight: 500,
            lineHeight: 1.2,
          }}
        >
          {advisor.name}
        </Typography>
      </Stack>

      <Stack
        direction="column"
        spacing={1.5}
        sx={{
          alignItems: { xs: "stretch", md: "flex-end" },
          width: { xs: "100%", md: "auto" },
        }}
      >
        <Stack
          direction="row"
          spacing={1}
          sx={{
            alignItems: "center",
            justifyContent: { xs: "flex-start", md: "flex-end" },
          }}
        >
          <Typography
            sx={{
              fontSize: "1.35rem",
              fontWeight: 500,
              color: "text.primary",
              textAlign: { xs: "left", md: "right" },
            }}
          >
            ${advisor.pricePerMinute.toFixed(2)}/min
          </Typography>
          {showAvailabilityWarning && (
            <Tooltip title="Availability may be outdated">
              <WarningAmberOutlinedIcon
                aria-label="Availability may be outdated"
                sx={{ color: "warning.main", fontSize: 22 }}
              />
            </Tooltip>
          )}
        </Stack>

        <Stack direction="column" spacing={1.5} sx={{ width: { xs: "100%", md: 148 } }}>
          <AvailabilityButton
            channel="call"
            availability={availability.callAvailability}
            onAction={handleCall}
          />
          <AvailabilityButton
            channel="chat"
            availability={availability.chatAvailability}
            onAction={handleChat}
          />
        </Stack>
      </Stack>
    </Stack>
  );
}

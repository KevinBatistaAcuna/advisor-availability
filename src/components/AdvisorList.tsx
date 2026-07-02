"use client";

import {
  Alert,
  Box,
  CircularProgress,
  Divider,
  LinearProgress,
  Paper,
  Typography,
} from "@mui/material";

import { AdvisorListItem } from "@/components/AdvisorListItem";
import { useAdvisorAvailabilities } from "@/hooks/useAdvisorAvailabilities";
import { useAdvisorListings } from "@/hooks/useAdvisorListings";

export function AdvisorList() {
  const { advisors, isLoading, isError, error } = useAdvisorListings();
  const {
    availabilityById,
    isRefreshing,
    isAvailabilityError,
    availabilityError,
  } = useAdvisorAvailabilities(advisors);

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          py: 8,
        }}
      >
        <CircularProgress aria-label="Loading advisors" />
      </Box>
    );
  }

  if (isError) {
    return (
      <Alert severity="error">
        {error instanceof Error
          ? error.message
          : "Unable to load advisor listings."}
      </Alert>
    );
  }

  if (advisors.length === 0) {
    return (
      <Typography sx={{ color: "text.secondary" }}>
        No advisors are available right now.
      </Typography>
    );
  }

  return (
    <Box>
      {isAvailabilityError && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          {availabilityError instanceof Error
            ? `Availability could not be updated: ${availabilityError.message}. Showing the last known status.`
            : "Availability could not be updated. Showing the last known status."}
        </Alert>
      )}

      <Paper
        elevation={0}
        sx={{
          bgcolor: "background.paper",
          px: { xs: 1, md: 2 },
          width: "100%",
        }}
      >
        {isRefreshing && (
          <LinearProgress
            aria-label="Updating advisor availability"
            sx={{ mb: 1, borderRadius: 1 }}
          />
        )}
        {advisors.map((advisor, index) => {
          const availability = availabilityById[advisor.id] ?? {
            id: advisor.id,
            callAvailability: advisor.callAvailability,
            chatAvailability: advisor.chatAvailability,
          };

          return (
            <Box key={advisor.id}>
              <AdvisorListItem
                advisor={advisor}
                availability={availability}
                showAvailabilityWarning={isAvailabilityError}
              />
              {index < advisors.length - 1 && <Divider />}
            </Box>
          );
        })}
      </Paper>
    </Box>
  );
}

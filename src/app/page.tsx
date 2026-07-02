import { Box, Container, Typography } from "@mui/material";

import { AdvisorList } from "@/components/AdvisorList";

export default function Home() {
  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        py: { xs: 3, md: 4 },
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h4"
          component="h1"
          sx={{
            fontWeight: 700,
            mb: 3,
            color: "text.primary",
            textAlign: "center",
          }}
        >
          Advisor Availability
        </Typography>

        <AdvisorList />
      </Container>
    </Box>
  );
}

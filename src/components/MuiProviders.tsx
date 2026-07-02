"use client";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import type { ReactNode } from "react";

import { AppProviders } from "@/components/AppProviders";

const theme = createTheme({
  palette: {
    primary: {
      main: "#00a6a6",
      dark: "#009494",
    },
    background: {
      default: "#ffffff",
      paper: "#ffffff",
    },
    text: {
      primary: "#1a1a1a",
    },
  },
  typography: {
    fontFamily: "var(--font-geist-sans), Arial, sans-serif",
  },
  shape: {
    borderRadius: 6,
  },
});

type MuiProvidersProps = {
  children: ReactNode;
};

export function MuiProviders({ children }: MuiProvidersProps) {
  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppProviders>{children}</AppProviders>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}

import { describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";

import { AvailabilityButton } from "@/components/AvailabilityButton";
import { renderWithProviders } from "@/test/renderWithProviders";

describe("AvailabilityButton", () => {
  it("renders CALL NOW enabled for call availability now", () => {
    const screen = renderWithProviders(
      <AvailabilityButton channel="call" availability="now" />
    );

    const button = screen.getByRole("button", { name: "CALL NOW" });

    expect(button).toBeEnabled();
    expect(button).toHaveTextContent("CALL NOW");
  });

  it("renders CALL LATER disabled for call availability later", () => {
    const screen = renderWithProviders(
      <AvailabilityButton channel="call" availability="later" />
    );

    const button = screen.getByRole("button", { name: "CALL LATER" });

    expect(button).toBeDisabled();
    expect(button).toHaveTextContent("CALL LATER");
  });

  it("renders CHAT NOW enabled for chat availability now", () => {
    const screen = renderWithProviders(
      <AvailabilityButton channel="chat" availability="now" />
    );

    expect(screen.getByRole("button", { name: "CHAT NOW" })).toBeEnabled();
  });

  it("renders CHAT LATER disabled for chat availability later", () => {
    const screen = renderWithProviders(
      <AvailabilityButton channel="chat" availability="later" />
    );

    expect(screen.getByRole("button", { name: "CHAT LATER" })).toBeDisabled();
  });

  it("invokes onAction when the button is available", async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();

    const screen = renderWithProviders(
      <AvailabilityButton
        channel="call"
        availability="now"
        onAction={onAction}
      />
    );

    await user.click(screen.getByRole("button", { name: "CALL NOW" }));

    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it("does not invoke onAction when the button is unavailable", () => {
    const onAction = vi.fn();

    const screen = renderWithProviders(
      <AvailabilityButton
        channel="chat"
        availability="later"
        onAction={onAction}
      />
    );

    const button = screen.getByRole("button", { name: "CHAT LATER" });

    expect(button).toBeDisabled();
    expect(onAction).not.toHaveBeenCalled();
  });
});

/**
 * Shared interval for advisor availability updates.
 * - Server: rotates availability states on this window
 * - Client: polls the batch availability endpoint at the same interval
 */
export const ADVISOR_AVAILABILITY_INTERVAL_MS = 30_000;

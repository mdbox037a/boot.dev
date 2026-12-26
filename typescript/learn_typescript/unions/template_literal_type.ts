export type LogLevel = "info" | "warn" | "error";
export type LogSourceType = "api" | "database" | "auth";

// ?

export function createLogEntry(message: LogMessage, source: LogSource): string {
  return `[${source}] LOG - ${message}`;
}

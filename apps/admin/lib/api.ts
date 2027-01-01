import { createApiClient } from "@repo/shared-types/api";

/**
 * Xangoes API client for the admin app.
 * Uses NEXT_PUBLIC_API_URL when set (direct call to backend),
 * or falls back to same-origin (pair with "/api" rewrite in next.config.ts).
 */
export const apiClient = createApiClient({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "",
});

export { ApiClientError, type ApiResponse, type PaginatedResponse } from "@repo/shared-types/api";

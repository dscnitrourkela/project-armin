export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  error?: string | Array<{ field: string; message: string }> | unknown;
  timestamp: string;
}

export interface PaginatedResponse<T = unknown> extends ApiResponse<T[]> {
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiRequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  params?: Record<string, string | number | boolean | undefined>;
  token?: string | null;
}

export class ApiClientError extends Error {
  public readonly status: number;
  public readonly timestamp: string;
  public readonly fieldErrors: Record<string, string>;
  public readonly response?: ApiResponse<unknown>;

  constructor(
    message: string,
    status: number,
    fieldErrors: Record<string, string> = {},
    response?: ApiResponse<unknown>,
  ) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.fieldErrors = fieldErrors;
    this.response = response;
    this.timestamp = response?.timestamp ?? new Date().toISOString();
  }
}

function parseFieldErrors(errorPayload: unknown): Record<string, string> {
  const fieldErrors: Record<string, string> = {};

  if (Array.isArray(errorPayload)) {
    for (const item of errorPayload) {
      if (
        item &&
        typeof item === "object" &&
        "field" in item &&
        "message" in item
      ) {
        const field = String(item.field);
        const message = String(item.message);
        if (field && message) {
          fieldErrors[field] = message;
        }
      }
    }
  } else if (errorPayload && typeof errorPayload === "object") {
    for (const [key, value] of Object.entries(errorPayload)) {
      if (typeof value === "string") {
        fieldErrors[key] = value;
      }
    }
  }

  return fieldErrors;
}

function normalizeBaseUrl(url: string): string {
  return url.trim().replace(/\/+$/, "");
}

function buildUrl(
  baseURL: string,
  path: string,
  params?: Record<string, string | number | boolean | undefined>,
): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const fullPath = `${baseURL}${cleanPath}`;

  if (!params) return fullPath;

  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      search.set(key, String(value));
    }
  }

  const query = search.toString();
  return query ? `${fullPath}?${query}` : fullPath;
}

const DEFAULT_TOKEN_KEY = "xangoes_auth_token";

export interface ApiClientConfig {
  baseURL?: string;
  tokenStorageKey?: string;
}

export class XangoesApiClient {
  private readonly baseURL: string;
  private readonly tokenStorageKey: string;
  private token: string | null = null;

  constructor(config: ApiClientConfig = {}) {
    this.baseURL = normalizeBaseUrl(config.baseURL ?? "");
    this.tokenStorageKey = config.tokenStorageKey ?? DEFAULT_TOKEN_KEY;
    this.token = this.readStoredToken();
  }

  private readStoredToken(): string | null {
    if (typeof window === "undefined") return null;
    try {
      return window.localStorage.getItem(this.tokenStorageKey);
    } catch {
      return null;
    }
  }

  public setToken(token: string | null): void {
    this.token = token;
    if (typeof window === "undefined") return;
    try {
      if (token) {
        window.localStorage.setItem(this.tokenStorageKey, token);
      } else {
        window.localStorage.removeItem(this.tokenStorageKey);
      }
    } catch {
      // Ignore storage access errors (e.g. private browsing restrictions)
    }
  }

  public getToken(): string | null {
    return this.token ?? this.readStoredToken();
  }

  public async request<T>(
    path: string,
    options: ApiRequestOptions = {},
  ): Promise<ApiResponse<T>> {
    const { body, params, token, headers, ...init } = options;
    const activeToken = token !== undefined ? token : this.getToken();
    const url = buildUrl(this.baseURL, path, params);

    const requestHeaders = new Headers(headers);
    if (body !== undefined && !requestHeaders.has("Content-Type")) {
      requestHeaders.set("Content-Type", "application/json");
    }
    if (activeToken && !requestHeaders.has("Authorization")) {
      requestHeaders.set("Authorization", `Bearer ${activeToken}`);
    }

    const res = await fetch(url, {
      ...init,
      headers: requestHeaders,
      body:
        body === undefined
          ? undefined
          : typeof body === "string"
            ? body
            : JSON.stringify(body),
    });

    const isJson = res.headers
      .get("content-type")
      ?.includes("application/json");
    const payload = isJson
      ? ((await res.json()) as ApiResponse<T>)
      : undefined;

    if (!res.ok || (payload && payload.success === false)) {
      const message =
        payload?.message ??
        `Request failed with status ${res.status} ${res.statusText}`;
      const fieldErrors = parseFieldErrors(payload?.error);
      throw new ApiClientError(message, res.status, fieldErrors, payload);
    }

    return (
      payload ?? {
        success: true,
        message: "Success",
        timestamp: new Date().toISOString(),
      }
    );
  }

  public get<T>(
    path: string,
    options?: Omit<ApiRequestOptions, "method" | "body">,
  ): Promise<ApiResponse<T>> {
    return this.request<T>(path, { ...options, method: "GET" });
  }

  public post<T>(
    path: string,
    body?: unknown,
    options?: Omit<ApiRequestOptions, "method" | "body">,
  ): Promise<ApiResponse<T>> {
    return this.request<T>(path, { ...options, method: "POST", body });
  }

  public patch<T>(
    path: string,
    body?: unknown,
    options?: Omit<ApiRequestOptions, "method" | "body">,
  ): Promise<ApiResponse<T>> {
    return this.request<T>(path, { ...options, method: "PATCH", body });
  }

  public put<T>(
    path: string,
    body?: unknown,
    options?: Omit<ApiRequestOptions, "method" | "body">,
  ): Promise<ApiResponse<T>> {
    return this.request<T>(path, { ...options, method: "PUT", body });
  }

  public delete<T>(
    path: string,
    options?: Omit<ApiRequestOptions, "method" | "body">,
  ): Promise<ApiResponse<T>> {
    return this.request<T>(path, { ...options, method: "DELETE" });
  }

  public health(): Promise<ApiResponse<Record<string, unknown>>> {
    return this.get<Record<string, unknown>>("/health");
  }

  public about(): Promise<ApiResponse<Record<string, unknown>>> {
    return this.get<Record<string, unknown>>("/");
  }
}

export function createApiClient(config?: ApiClientConfig): XangoesApiClient {
  return new XangoesApiClient(config);
}

/**
 * Default same-origin client. Prefer `createApiClient({ baseURL })`
 * (see `apps/web/lib/api.ts` and `apps/admin/lib/api.ts`).
 */
export const apiClient = new XangoesApiClient();

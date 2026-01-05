import type { ApiResponse } from "../types/api";

export const useBackendFetch = <T>(
  request: string | (() => string),
  options?: any
) => {
  const token = useCookie("auth_token");

  return useFetch<ApiResponse<T>>(request, {
    ...options,
    headers: {
      ...options?.headers,
      ...(token.value ? { Authorization: `Bearer ${token.value}` } : {}),
    },
    onResponse({ response }) {
      if (!response._data?.success) {
        // Handle logic error from backend (success: false)
      }
    },
  });
};

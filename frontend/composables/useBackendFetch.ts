import type { ApiResponse } from "../types/api";

export const useBackendFetch = <T>(
  request: string | (() => string),
  options?: any
) => {
  return useFetch<ApiResponse<T>>(request, {
    ...options,
    // Add default interceptors or headers here if needed
    onResponse({ response }) {
      // Global error handling or unwrapping could happen here
      if (!response._data?.success) {
        // Handle logic error from backend (success: false)
      }
    },
  });
};

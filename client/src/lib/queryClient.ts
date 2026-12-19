import { QueryClient } from "@tanstack/react-query";

// All portfolio data is static; queries resolve from local data.
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      retry: false,
    },
  },
});

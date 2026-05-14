import { RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import router from "@/router";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 1000 * 30,
    },
  },
});

export default function App() {
  return (
    // Make query client available throughout the app
    <QueryClientProvider client={queryClient}>
      {/* Read routers from router file */}
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}

import { Outlet } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "./Navbar";
import { toast, Toaster } from "sonner";
import { useEffect } from "react";

/**
 * RootLayout wraps every route.
 * AuthProvider lives here so it has access to useNavigate (inside RouterProvider).
 */
export default function RootLayout() {
  useEffect(() => {
    const handleRateLimit = () => {
      toast.error("Too many requests, please try again later");
    };
    window.addEventListener("api:rate-limited", handleRateLimit);
    return () =>
      window.removeEventListener("api:rate-limited", handleRateLimit);
  }, []);

  return (
    <AuthProvider>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <Outlet />
        </main>
        <Toaster position="bottom-right" richColors />
      </div>
    </AuthProvider>
  );
}

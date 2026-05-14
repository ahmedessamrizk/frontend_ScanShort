import { createBrowserRouter } from "react-router-dom";
import RootLayout from "@/components/layout/RootLayout";
import ProtectedRoute from "@/components/layout/ProtectedRoute";

// Public pages
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";

// Protected pages
import Dashboard from "@/pages/Dashboard";
import UrlDetails from "@/pages/UrlDetails";

// Error pages
import NotFound from "@/pages/error/NotFound";
import Disabled from "@/pages/error/Disabled";
import Expired from "@/pages/error/Expired";

const router = createBrowserRouter([
  {
    element: <RootLayout />, // AuthProvider wraps everything
    children: [
      // ── Public ────────────────────────────────────────────────────────────
      { path: "/", element: <Home /> },
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <Signup /> },

      // ── Redirect error pages ───────────────────────────────────────────────
      { path: "/link-not-found", element: <NotFound /> },
      { path: "/link-disabled", element: <Disabled /> },
      { path: "/link-expired", element: <Expired /> },

      // ── Protected (auth required) ──────────────────────────────────────────
      {
        element: <ProtectedRoute />,
        children: [
          { path: "/dashboard", element: <Dashboard /> },
          { path: "/dashboard/:id", element: <UrlDetails /> },
        ],
      },
      { path: "*", element: <NotFound /> }
    ],
  },
]);

export default router;

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { useNavigate } from "react-router-dom";
import { getToken, setToken, removeToken } from "@/utils/token";
import { getProfile } from "@/api/users.api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // ── Logout ──────────────────────────────────────────────────────────────────
  const logout = useCallback(() => {
    removeToken();
    setUser(null);
    navigate("/login");
  }, [navigate]);

  // ── Login — called after a successful POST /auth/login ────────────────────
  // Stores the token, then fetches the user profile to populate context
  const login = useCallback(async (token) => {
    setToken(token);
    try {
      const res = await getProfile();
      setUser(res.data);
    } catch {
      // If profile fetch fails after login, clear everything
      removeToken();
    }
  }, []);

  // ── Bootstrap — on mount, check if a token exists and fetch profile ────────
  useEffect(() => {
    const bootstrap = async () => {
      const token = getToken();
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const res = await getProfile();
        setUser(res.data);
      } catch {
        // Token is invalid or expired — clear it silently
        removeToken();
      } finally {
        setLoading(false);
      }
    };
    bootstrap();
  }, []);

  // ── Listen for global 401 events fired by the Axios interceptor ───────────
  useEffect(() => {
    const handle = () => {
      setUser(null);
      navigate("/login");
    };
    window.addEventListener("auth:unauthorized", handle);
    return () => window.removeEventListener("auth:unauthorized", handle);
  }, [navigate]);

  const isAuthenticated = Boolean(user);

  return (
    <AuthContext.Provider
      value={{ user, loading, isAuthenticated, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
};

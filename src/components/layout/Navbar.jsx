import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Sun,
  Moon,
  LogOut,
  LayoutDashboard,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/hooks/useTheme";
import logo from '@/assets/logo.png';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const closeMenu = () => setMenuOpen(false);

  const isLogin = pathname === "/login";
  const isSignup = (pathname === "/signup") || (pathname === "/" && !isAuthenticated);

  return (
    <nav className="bg-slate-200 dark:bg-slate-900 border-b border-slate-300 dark:border-slate-800 shadow-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-2 text-xl font-bold text-slate-800 dark:text-slate-100"
        >
          <img src={logo} alt="ScanShort" className="h-7 w-7" />
          ScanShort
        </Link>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="rounded-full p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-800 transition-colors duration-200 cursor-pointer"
        >
          {isDark ? (
            <Sun className="h-6 w-6 text-amber-400" />
          ) : (
            <Moon className="h-6 w-6 text-slate-500" />
          )}
        </button>

        {/* Desktop right side */}
        <div className="hidden md:flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                {user?.name}
              </span>

              <Link
                to="/dashboard"
                className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${pathname === "/dashboard" ? "text-blue-600 dark:text-blue-400" : "text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400"}`}
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>

              <button
                onClick={logout}
                className="flex items-center gap-1.5 text-sm font-medium text-red-500 hover:opacity-75 transition-opacity cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              {isSignup && (
                <Link
                  to="/login"
                  className={`text-sm font-medium transition-colors px-4 py-2 rounded-md bg-slate-300 dark:bg-slate-700 hover:opacity-90 text-blue-600 dark:text-blue-400`}
                >
                  Login
                </Link>
              )}

              {isLogin && (
                <Link
                  to="/signup"
                  className={`rounded-md px-4 py-2 text-sm font-medium transition-opacity bg-blue-600 text-white hover:opacity-90`}
                >
                  Sign Up
                </Link>
              )}
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden rounded-full p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-300 dark:border-slate-800 bg-slate-200 dark:bg-slate-900 px-4 py-4 flex flex-col gap-3">
          {isAuthenticated ? (
            <>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                {user?.name}
              </span>

              <Link
                to="/dashboard"
                onClick={closeMenu}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${pathname === "/dashboard" ? "text-blue-600 dark:text-blue-400" : "text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400"}`}
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>

              <button
                onClick={() => {
                  logout();
                  closeMenu();
                }}
                className="flex items-center gap-2 text-sm font-medium text-red-500 hover:opacity-75 transition-opacity cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              {isSignup && (
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className={`rounded-md px-4 py-2 text-sm font-medium text-center transition-opacity bg-slate-300 dark:bg-slate-700 hover:opacity-90 text-blue-600 dark:text-blue-400`}
                >
                  Login
                </Link>
              )}

              {isLogin && (
                <Link
                  to="/signup"
                  onClick={closeMenu}
                  className={`rounded-md px-4 py-2 text-sm font-medium text-white text-center transition-opacity bg-blue-600 hover:opacity-90`}
                >
                  Sign Up
                </Link>
              )}
            </>
          )}
        </div>
      )}
    </nav>
  );
}

import React, {
  useState,
  useEffect,
  createContext,
  useContext
} from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Dashboard from "./pages/Dashboard";
import Candidates from "./pages/Candidates";
import CandidateDetails from "./pages/CandidateDetails";
import LoginPage from "./pages/LoginPage";
import NotFound from "./pages/NotFound";

export const ThemeContext = createContext({
  theme: "light",
  toggleTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

function AppLayout() {

  const location = useLocation();

  const { loading } = useAuth();

  const hideNavbar = location.pathname === "/login";

  if (loading) {

    return (

      <div className="min-h-screen flex items-center justify-center">

        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>

      </div>

    );

  }

  return (
    <>
      {!hideNavbar && <Navbar />}

      <main className="flex-1">
        <Routes>

          {/* Login */}

          <Route
            path="/login"
            element={<LoginPage />}
          />

          {/* Dashboard */}

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Candidates */}

          <Route
            path="/candidates"
            element={
              <ProtectedRoute>
                <Candidates />
              </ProtectedRoute>
            }
          />

          {/* Candidate Details */}

          <Route
            path="/candidate/:id"
            element={
              <ProtectedRoute>
                <CandidateDetails />
              </ProtectedRoute>
            }
          />

          {/* 404 */}

          <Route
            path="*"
            element={<NotFound />}
          />

        </Routes>
      </main>

      {!hideNavbar && (
        <footer className="border-t border-gray-200 dark:border-gray-700 py-4 mt-auto">
          <div className="max-w-6xl mx-auto px-4 text-center text-xs text-gray-400 dark:text-gray-500">
            © {new Date().getFullYear()} ScreenAI. All rights reserved.
          </div>
        </footer>
      )}
    </>
  );
}

function App() {

  const [theme, setTheme] = useState(() => {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme) return savedTheme;

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  useEffect(() => {

    const root = document.documentElement;
    const body = document.body;

    if (theme === "dark") {
      root.classList.add("dark");
      body.classList.add("dark");
    } else {
      root.classList.remove("dark");
      body.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);

  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) =>
      prev === "light" ? "dark" : "light"
    );
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
      }}
    >
      <ToastProvider>
        <BrowserRouter>
          <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">

            <AppLayout />

          </div>
        </BrowserRouter>
      </ToastProvider>
    </ThemeContext.Provider>
  );
}

export default App;
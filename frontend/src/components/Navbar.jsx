import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Sun,
  Moon,
  Menu,
  X,
  LogOut,
  User
} from "lucide-react";

import { useTheme } from "../App";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {

  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {

    logout();

    navigate("/login", {
      replace: true
    });

  };

  return (

    <header className="sticky top-0 z-40 border-b border-gray-200 dark:border-gray-700 bg-white/90 dark:bg-gray-900/90 backdrop-blur">

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        {/* Brand */}

        <NavLink
          to="/"
          className="flex items-center gap-3"
        >

          <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg">

            AI

          </div>

          <div>

            <h1 className="text-lg font-bold text-gray-900 dark:text-white">

              ScreenAI

            </h1>

            <p className="text-xs text-gray-500">

              AI Resume Screening

            </p>

          </div>

        </NavLink>

        {/* Desktop Navigation */}

        <nav className="hidden md:flex items-center gap-8">

          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive
                ? "text-blue-600 font-semibold"
                : "text-gray-600 dark:text-gray-300 hover:text-blue-600"
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/candidates"
            className={({ isActive }) =>
              isActive
                ? "text-blue-600 font-semibold"
                : "text-gray-600 dark:text-gray-300 hover:text-blue-600"
            }
          >
            Candidates
          </NavLink>

        </nav>

        {/* Right Side */}

        <div className="flex items-center gap-4">

          {/* Recruiter */}

          {user && (

            <div className="hidden lg:flex items-center gap-3 px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">

              <div className="h-10 w-10 rounded-full bg-blue-600 text-white flex items-center justify-center">

                <User size={18} />

              </div>

              <div>

                <p className="text-sm font-semibold">

                  {user.name}

                </p>

                <p className="text-xs text-gray-500">

                  {user.role}

                </p>

              </div>

            </div>

          )}

          {/* Dark Mode */}

          <button

            onClick={toggleTheme}

            className="h-10 w-10 rounded-xl border border-gray-300 dark:border-gray-700 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800"

          >

            {theme === "dark"

              ? <Sun size={18} />

              : <Moon size={18} />

            }

          </button>

          {/* Logout */}

          <button

            onClick={handleLogout}

            className="hidden md:flex items-center gap-2 rounded-xl bg-red-500 hover:bg-red-600 text-white px-4 py-2 transition"

          >

            <LogOut size={18} />

            Logout

          </button>

          {/* Mobile */}

          <button

            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}

            className="md:hidden"

          >

            {mobileMenuOpen
              ? <X />
              : <Menu />
            }

          </button>

        </div>

      </div>

      {mobileMenuOpen && (

        <div className="md:hidden border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">

          <div className="p-4 space-y-3">

            <NavLink
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block"
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/candidates"
              onClick={() => setMobileMenuOpen(false)}
              className="block"
            >
              Candidates
            </NavLink>

            <button

              onClick={handleLogout}

              className="w-full mt-4 rounded-lg bg-red-500 text-white py-2"

            >

              Logout

            </button>

          </div>

        </div>

      )}

    </header>

  );

};

export default Navbar;
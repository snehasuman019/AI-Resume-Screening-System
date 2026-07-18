import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Sun, Moon, Menu, X, LogOut } from "lucide-react";

import { useTheme } from "../App";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {

  const { theme, toggleTheme } = useTheme();

  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {

    logout();

    navigate("/login", { replace: true });

  };

  return (

    <header className="sticky top-0 z-40 w-full border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-sm">

      <div className="max-w-7xl mx-auto h-16 flex items-center justify-between px-6">

        {/* Logo */}

        <NavLink
          to="/"
          className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
        >

          ScreenAI

        </NavLink>

        {/* Desktop Navigation */}

        <nav className="hidden md:flex items-center gap-8">

          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive
                ? "text-blue-600 font-semibold"
                : "text-gray-600 dark:text-gray-300 hover:text-blue-600 transition"
            }
          >

            Dashboard

          </NavLink>

          <NavLink
            to="/candidates"
            className={({ isActive }) =>
              isActive
                ? "text-blue-600 font-semibold"
                : "text-gray-600 dark:text-gray-300 hover:text-blue-600 transition"
            }
          >

            Candidates

          </NavLink>

        </nav>

        {/* Right Section */}

        <div className="flex items-center gap-4">

          {/* User Info */}

          <div className="hidden md:block text-right">

            <p className="text-sm font-semibold text-gray-800 dark:text-white">

              {user?.name || "Recruiter"}

            </p>

            <p className="text-xs text-gray-500">

              {user?.email}

            </p>

          </div>

          {/* Avatar */}

          <div className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold">

            {(user?.name || "R").charAt(0).toUpperCase()}

          </div>

          {/* Dark Mode */}

          <button
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="flex items-center justify-center h-10 w-10 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >

            {theme === "dark"

              ? <Sun size={18} />

              : <Moon size={18} />}

          </button>

          {/* Logout */}

          <button
            onClick={handleLogout}
            className="hidden md:flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
          >

            <LogOut size={18} />

            Logout

          </button>

          {/* Mobile Menu */}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="md:hidden flex items-center justify-center h-10 w-10 rounded-lg border border-gray-300 dark:border-gray-600"
          >

            {mobileMenuOpen

              ? <X size={20} />

              : <Menu size={20} />}

          </button>

        </div>

      </div>

      {/* Mobile Navigation */}

      {mobileMenuOpen && (

        <div className="md:hidden border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">

          <nav className="flex flex-col p-4 gap-3">

            <NavLink
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-blue-600"
            >

              Dashboard

            </NavLink>

            <NavLink
              to="/candidates"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-blue-600"
            >

              Candidates

            </NavLink>

            <hr />

            <div>

              <p className="font-semibold">

                {user?.name}

              </p>

              <p className="text-sm text-gray-500">

                {user?.email}

              </p>

            </div>

            <button
              onClick={handleLogout}
              className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg"
            >

              <LogOut size={18} />

              Logout

            </button>

          </nav>

        </div>

      )}

    </header>

  );

};

export default Navbar;
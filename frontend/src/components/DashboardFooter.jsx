import React from "react";
import { useAuth } from "../context/AuthContext";

const DashboardFooter = () => {
  const { user } = useAuth();

  return (
    <div className="mt-12">
      <div className="rounded-2xl bg-white dark:bg-gray-800 shadow-md p-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              ScreenAI Dashboard
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              AI Powered Resume Screening & Candidate Matching Platform
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Logged in as
              </p>
              <p className="text-blue-600 dark:text-blue-400 font-semibold">
                {user?.name || "Recruiter"}
              </p>
            </div>
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white text-lg font-bold">
              {(user?.name || "R").charAt(0).toUpperCase()}
            </div>
          </div>
        </div>
        <div className="border-t border-gray-200 dark:border-gray-700 mt-6 pt-5 text-center text-xs text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} ScreenAI • Built with FastAPI, React, MongoDB & Gemini AI
        </div>
      </div>
    </div>
  );
};

export default DashboardFooter;

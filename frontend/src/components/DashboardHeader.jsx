import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const DashboardHeader = () => {
  const { user } = useAuth();

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 text-white shadow-2xl overflow-hidden">
      <div className="flex flex-col lg:flex-row justify-between items-center p-10">
        {/* Left Side */}
        <div className="max-w-3xl">
          <p className="text-blue-100 text-sm mb-2">
            {greeting()},{" "}
            <span className="font-semibold">
              {user?.name || "Recruiter"}
            </span>
            👋
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
            AI Resume Screening Platform
          </h1>
          <p className="mt-5 text-blue-100 text-lg leading-8">
            Screen resumes intelligently using AI, semantic similarity,
            skill-gap analysis and Gemini powered recommendations.
          </p>
        </div>
        {/* Right Side */}
        <div className="hidden lg:flex">
          <Sparkles size={170} className="text-white/20" />
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;

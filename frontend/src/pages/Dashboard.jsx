import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Activity } from "lucide-react";

import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";

import {
  parseResume,
  getResumeSkills,
  getCandidateStats,
  getCandidates,
} from "../Services/api";

import DashboardHeader from "../components/DashboardHeader";
import StatsCards from "../components/StatsCards";
import ResumeSection from "../components/ResumeSection";
import JobDescriptionForm from "../components/JobDescriptionForm";
import MatchResult from "../components/MatchResult";
import GeminiFeedback from "../components/GeminiFeedback";
import DashboardCharts from "../components/DashboardCharts";
import RecentCandidates from "../components/RecentCandidates";
import RecruiterTimeline, { addRecruiterLog } from "../components/RecruiterTimeline";
import DashboardFooter from "../components/DashboardFooter";

const Dashboard = () => {
  const { addToast } = useToast();
  const { user } = useAuth();

  // Resume State
  const [uploadedFilename, setUploadedFilename] = useState("");
  const [resumePreview, setResumePreview] = useState("");
  const [resumeSkills, setResumeSkills] = useState([]);
  const [uploadLoading, setUploadLoading] = useState(false); // Can pass to ResumeSection if needed

  // Analysis State
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  // Dashboard Data State
  const [stats, setStats] = useState({
    total_candidates: 0,
    highest_match_score: 0,
    average_match_score: 0,
    lowest_match_score: 0,
  });
  const [recentCandidates, setRecentCandidates] = useState([]);
  const [dashboardLoading, setDashboardLoading] = useState(true);

  // Load Dashboard Data
  const loadDashboard = useCallback(async () => {
    try {
      setDashboardLoading(true);
      const [statsData, candidates] = await Promise.all([
        getCandidateStats(),
        getCandidates(),
      ]);
      setStats(statsData);
      setRecentCandidates(candidates?.slice(0, 5) || []);
    } catch (error) {
      console.error(error);
      addToast("Failed to load dashboard data.", "error");
    } finally {
      setDashboardLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  // Handlers
  const handleResumeUpload = async (filename) => {
    try {
      setUploadLoading(true);
      setUploadedFilename(filename);

      const [resume, skills] = await Promise.all([
        parseResume(),
        getResumeSkills(),
      ]);

      setResumePreview(resume?.text || "");
      setResumeSkills(skills?.skills || []);
      addRecruiterLog("cv_uploaded", `Resume ${filename} uploaded successfully.`);
      addToast("Resume parsed successfully.", "success");
    } catch (error) {
      console.error(error);
      addToast("Unable to parse resume.", "error");
    } finally {
      setUploadLoading(false);
    }
  };

  const handleAnalysisStart = () => {
    setAnalysisLoading(true);
    addRecruiterLog("analysis_started", "AI analysis started.");
  };

  const handleAnalysisSuccess = (data) => {
    setAnalysisResult(data);
    setAnalysisLoading(false);
    addRecruiterLog("candidate_analyzed", `Resume matched successfully. Score: ${data?.match_score || 0}%`);
    loadDashboard();
  };

  // Animation Variants
  const pageVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
  };

  if (dashboardLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6"
    >
      <DashboardHeader />

      <StatsCards stats={stats} uploadedFilename={uploadedFilename} />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-8">
        {/* LEFT COLUMN */}
        <div className="space-y-6">
          <ResumeSection
            uploadedFilename={uploadedFilename}
            resumePreview={resumePreview}
            resumeSkills={resumeSkills}
            onResumeUpload={handleResumeUpload}
          />
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-xl">
                <Activity className="text-purple-600 dark:text-purple-300" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                  AI Resume Analysis
                </h2>
                <p className="text-sm text-gray-500">
                  Paste a Job Description to start AI analysis
                </p>
              </div>
            </div>
            <JobDescriptionForm
              resumeFilename={uploadedFilename}
              onAnalysisStart={handleAnalysisStart}
              onAnalysisSuccess={handleAnalysisSuccess}
            />
          </motion.div>

          {/* AI PROCESSING SPINNER */}
          {analysisLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 flex flex-col items-center justify-center min-h-[250px]"
            >
              <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600 mb-4"></div>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                AI Processing Resume...
              </h2>
              <p className="text-gray-500 mt-2">
                Generating embeddings and calculating semantic similarity...
              </p>
            </motion.div>
          )}

          {/* ANALYSIS RESULT */}
          {analysisResult && !analysisLoading && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <MatchResult analysisResult={analysisResult} />
              <GeminiFeedback analysisResult={analysisResult} />
            </motion.div>
          )}

          {/* DASHBOARD CHARTS */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"
          >
            <div className="flex items-center gap-3 mb-5">
              <TrendingUp className="text-blue-600" size={26} />
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                Dashboard Analytics
              </h2>
            </div>
            <DashboardCharts stats={stats} candidates={recentCandidates} />
          </motion.div>

          {/* RECENT SCREENINGS */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <RecentCandidates recentCandidates={recentCandidates} />
          </motion.div>

          {/* RECRUITER ACTIVITY */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"
          >
            <RecruiterTimeline />
          </motion.div>
        </div>
      </div>

      <DashboardFooter />
    </motion.div>
  );
};

export default Dashboard;
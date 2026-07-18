// import React, { useState, useEffect, useCallback } from 'react';
// import { motion } from 'framer-motion';
// import { FileText, Cpu, CheckCircle2, Award, Users, TrendingUp, History, ClipboardCheck, ArrowRight, Eye, Sparkles } from 'lucide-react';
// import { getUploadedResumeSkills, getUploadedResumeParse, getCandidates, getCandidateStats, getCandidateById } from '../api/api';
// import { useToast } from '../context/ToastContext';
// import UploadForm from '../components/UploadForm';
// import JobDescriptionForm from '../components/JobDescriptionForm';
// import SkillBadge from '../components/SkillBadge';
// import FeedbackCard from '../components/FeedbackCard';
// import LoadingSpinner from '../components/LoadingSpinner';
// import DashboardCharts from '../components/DashboardCharts';
// import RecruiterTimeline, { addRecruiterLog } from '../components/RecruiterTimeline';

// const Dashboard = () => {
//   const { addToast } = useToast();
//   const [uploadedFilename, setUploadedFilename] = useState('');
//   const [parsingCV, setParsingCV] = useState(false);
//   const [parsedSkills, setParsedSkills] = useState([]);
//   const [parsedTextPreview, setParsedTextPreview] = useState('');
  
//   const [analyzing, setAnalyzing] = useState(false);
//   const [analysisResult, setAnalysisResult] = useState(null);

//   // Statistics & History states
//   const [stats, setStats] = useState(null);
//   const [statsLoading, setStatsLoading] = useState(true);
//   const [allCandidates, setAllCandidates] = useState([]);
//   const [recentScreenings, setRecentScreenings] = useState([]);
//   const [recentLoading, setRecentLoading] = useState(true);

//   // Fetch metrics & recent profiles
//   const loadDashboardData = useCallback(async () => {
//     setStatsLoading(true);
//     setRecentLoading(true);
//     try {
//       const statsData = await getCandidateStats();
//       setStats(statsData);
      
//       const candidatesList = await getCandidates();
//       setAllCandidates(candidatesList);
//       setRecentScreenings(candidatesList.slice(0, 5)); // show latest 5
//     } catch (err) {
//       console.error('Failed to load dashboard metrics:', err);
//     } finally {
//       setStatsLoading(false);
//       setRecentLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     loadDashboardData();
//   }, [loadDashboardData]);

//   // When a resume upload succeeds
//   const handleUploadSuccess = async (filename) => {
//     setUploadedFilename(filename);
//     setAnalysisResult(null);
//     setParsingCV(true);
    
//     // Add activity log
//     addRecruiterLog('cv_uploaded', `Uploaded CV: ${filename}.`);
    
//     try {
//       // Get immediate parsing feedback
//       const [skillsRes, parseRes] = await Promise.all([
//         getUploadedResumeSkills(),
//         getUploadedResumeParse()
//       ]);
      
//       setParsedSkills(skillsRes.skills || []);
//       setParsedTextPreview(parseRes.text || '');
//       addToast('CV Parsed successfully! Proceed to write a Job Description.', 'info');
//     } catch (err) {
//       console.error(err);
//       addToast('Resume uploaded, but failed to fetch parsing preview.', 'warning');
//     } finally {
//       setParsingCV(false);
//     }
//   };

//   const handleAnalysisStart = () => {
//     setAnalyzing(true);
//     setAnalysisResult(null);
//   };

//   const handleAnalysisSuccess = (result) => {
//     setAnalysisResult(result);
//     setAnalyzing(false);
    
//     // Log the match action
//     addRecruiterLog('candidate_analyzed', `Matched ${result.resume_filename}. Score: ${result.match_score}%`);
    
//     loadDashboardData(); // Refresh history and statistics
    
//     // Smooth scroll to results
//     setTimeout(() => {
//       document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
//     }, 100);
//   };

//   // Load a previously screened candidate from the sidebar history
//   const handleSelectRecent = async (candidateId) => {
//     setAnalyzing(true);
//     setAnalysisResult(null);
//     try {
//       const fullCandidate = await getCandidateById(candidateId);
//       setAnalysisResult(fullCandidate);
//       setUploadedFilename(fullCandidate.resume_filename);
//       setParsedSkills(fullCandidate.skills_found || []);
//       setParsedTextPreview(fullCandidate.resume_text || '');
      
//       addToast(`Loaded assessment: ${fullCandidate.resume_filename}`, 'success');
      
//       setTimeout(() => {
//         document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
//       }, 100);
//     } catch (err) {
//       console.error(err);
//       addToast('Failed to load candidate details.', 'error');
//     } finally {
//       setAnalyzing(false);
//     }
//   };

//   // Helper for match score color mapping
//   const getScoreColorHex = (score) => {
//     if (score >= 70) return '#10b981'; // emerald-500
//     if (score >= 40) return '#f59e0b'; // amber-500
//     return '#ef4444'; // rose-500
//   };

//   const getScoreBgClass = (score) => {
//     if (score >= 70) return 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/30';
//     if (score >= 40) return 'bg-amber-50 text-amber-800 dark:bg-amber-950/20 dark:text-amber-400 border-amber-100 dark:border-amber-900/30';
//     return 'bg-rose-50 text-rose-800 dark:bg-rose-950/20 dark:text-rose-400 border-rose-100 dark:border-rose-900/30';
//   };

//   // SVG Radial Gauge Params
//   const radius = 45;
//   const strokeWidth = 8;
//   const circumference = 2 * Math.PI * radius;

//   // Animation variants
//   const pageVariants = {
//     initial: { opacity: 0, y: 15 },
//     animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
//   };

//   return (
//     <motion.div
//       initial="initial"
//       animate="animate"
//       variants={pageVariants}
//       className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8"
//     >
//       {/* Hero Welcome Banner */}
//       <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 dark:from-slate-950 dark:via-blue-950 dark:to-slate-950 p-6 md:p-8 text-white shadow-xl border border-indigo-950/40 dark:border-slate-800 transition-colors duration-300">
//         {/* Glow Particles */}
//         <div className="absolute top-0 right-0 -mt-6 -mr-6 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
//         <div className="absolute bottom-0 left-0 -mb-6 -ml-6 w-80 h-80 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
        
//         <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
//           <div className="space-y-2">
//             <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/15 border border-blue-500/25 px-3 py-1 text-xs font-semibold text-blue-300">
//               <Sparkles className="h-3.5 w-3.5 text-blue-400 animate-pulse" />
//               SaaS AI Recruiter Platform
//             </div>
//             <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
//               Talent Screening Hub
//             </h1>
//             <p className="text-slate-400 text-xs md:text-sm max-w-xl leading-relaxed">
//               Upload CVs, verify extracted skills automatically, and generate contextual matching score indexes using Gemini AI modeling.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Main Grid: Upload Area & Match Form */}
//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
//         {/* Left Column (Span 5): Upload Form & Recruiter Timeline History */}
//         <div className="lg:col-span-5 space-y-8">
//           <UploadForm onUploadSuccess={handleUploadSuccess} />

//           {/* Recruiter Timeline log */}
//           <RecruiterTimeline />
//         </div>

//         {/* Right Column (Span 7): Processing / Immediate Parse Feedback / JD Input */}
//         <div className="lg:col-span-7">
//           {parsingCV ? (
//             <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center shadow-sm">
//               <LoadingSpinner text="Reading PDF layout, extracting keyword parameters, and compiling skill list..." />
//             </div>
//           ) : uploadedFilename ? (
//             <div className="space-y-6">
//               {/* Interactive Immediate Feedback CV Card */}
//               <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4 animate-fade-in-up transition-colors duration-300">
//                 <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2.5">
//                   <ClipboardCheck className="h-4.5 w-4.5 text-emerald-500" />
//                   <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
//                     Immediate CV Parsing Feedback
//                   </h3>
//                 </div>

//                 {/* Parsed Skills */}
//                 <div className="space-y-2">
//                   <p className="text-2xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Extracted Tech Skills:</p>
//                   <div className="flex flex-wrap gap-1.5">
//                     {parsedSkills.length > 0 ? (
//                       parsedSkills.map((skill, index) => (
//                         <SkillBadge key={index} skill={skill} isFound={true} />
//                       ))
//                     ) : (
//                       <span className="text-xs italic text-slate-400">No skills parsed yet.</span>
//                     )}
//                   </div>
//                 </div>

//                 {/* CV Text Preview */}
//                 {parsedTextPreview && (
//                   <div className="space-y-1.5">
//                     <p className="text-2xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Extracted Text Preview:</p>
//                     <div className="text-3xs font-mono bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-800 p-2.5 rounded-lg text-slate-650 dark:text-slate-400 max-h-[85px] overflow-y-auto leading-relaxed whitespace-pre-wrap">
//                       {parsedTextPreview.substring(0, 350)}...
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* Job Description Matching Form */}
//               <JobDescriptionForm
//                 resumeFilename={uploadedFilename}
//                 onAnalysisStart={handleAnalysisStart}
//                 onAnalysisSuccess={handleAnalysisSuccess}
//               />
//             </div>
//           ) : (
//             <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 p-12 text-center flex flex-col items-center justify-center min-h-[320px] border-dashed">
//               <FileText className="h-12 w-12 text-slate-350 dark:text-slate-700 mb-3" />
//               <h3 className="font-semibold text-slate-700 dark:text-slate-350 text-sm">Upload A Candidate CV</h3>
//               <p className="text-xs text-slate-500 dark:text-slate-500 mt-1 max-w-xs leading-relaxed">
//                 Add a PDF resume. The screening engine will extract candidate skills and output an immediate text preview.
//               </p>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Analysis In-Progress Loader */}
//       {analyzing && (
//         <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 shadow-sm">
//           <LoadingSpinner text="Deep semantic matching is in progress. Google Gemini AI is compiling feedback and suggested interview questions..." />
//         </div>
//       )}

//       {/* Matching Results Section */}
//       {analysisResult && !analyzing && (
//         <div id="results-section" className="space-y-8 border-t border-slate-200 dark:border-slate-800 pt-8 animate-fade-in-up">
//           <div className="flex items-center gap-2">
//             <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-450">
//               <CheckCircle2 className="h-4 w-4" />
//             </div>
//             <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
//               Screening Assessment Details
//             </h2>
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
//             {/* Left Result Card: Radial Progress Score Gauge */}
//             <div className="space-y-6">
//               <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm flex flex-col items-center text-center space-y-6 transition-colors duration-300">
//                 <p className="text-xs font-bold text-slate-450 dark:text-slate-500 uppercase tracking-widest">
//                   Overall Compatibility
//                 </p>

//                 {/* SVG Gauge */}
//                 <div className="relative flex items-center justify-center">
//                   <svg className="w-32 h-32 transform -rotate-90">
//                     <circle
//                       cx="64"
//                       cy="64"
//                       r={radius}
//                       fill="transparent"
//                       stroke={localStorage.getItem('theme') === 'dark' ? '#1e293b' : '#f1f5f9'}
//                       strokeWidth={strokeWidth}
//                     />
//                     <circle
//                       cx="64"
//                       cy="64"
//                       r={radius}
//                       fill="transparent"
//                       stroke={getScoreColorHex(analysisResult.match_score)}
//                       strokeWidth={strokeWidth}
//                       strokeDasharray={circumference}
//                       strokeDashoffset={circumference - (analysisResult.match_score / 100) * circumference}
//                       strokeLinecap="round"
//                       className="transition-all duration-1000 ease-out"
//                     />
//                   </svg>
//                   {/* Central Text */}
//                   <div className="absolute flex flex-col items-center justify-center">
//                     <span className="text-3xl font-extrabold text-slate-800 dark:text-slate-100">
//                       {analysisResult.match_score}%
//                     </span>
//                     <span className="text-4xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider mt-0.5 animate-pulse">
//                       Match
//                     </span>
//                   </div>
//                 </div>

//                 <div className="w-full border-t border-slate-100 dark:border-slate-800 pt-4 flex flex-col items-center">
//                   <span className="text-3xs text-slate-450 dark:text-slate-500 font-bold uppercase tracking-widest">Selected Profile</span>
//                   <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-1 max-w-[200px] truncate" title={analysisResult.resume_filename}>
//                     {analysisResult.resume_filename}
//                   </span>
//                 </div>
//               </div>

//               {/* Skills Found vs Missing Badge List */}
//               <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4 transition-colors duration-300">
//                 <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm border-b border-slate-100 dark:border-slate-800 pb-2">
//                   Talent Skills Audit
//                 </h3>

//                 {/* Found */}
//                 <div className="space-y-2">
//                   <h4 className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
//                     <span>Skills Found ({analysisResult.skills_found?.length || 0})</span>
//                   </h4>
//                   <div className="flex flex-wrap gap-1.5">
//                     {analysisResult.skills_found && analysisResult.skills_found.length > 0 ? (
//                       analysisResult.skills_found.map((skill, index) => (
//                         <SkillBadge key={index} skill={skill} isFound={true} />
//                       ))
//                     ) : (
//                       <span className="text-xs italic text-slate-400">None detected.</span>
//                     )}
//                   </div>
//                 </div>

//                 {/* Missing */}
//                 <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-850 mt-2">
//                   <h4 className="text-xs font-semibold text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
//                     <span>Missing Skills ({analysisResult.missing_skills?.length || 0})</span>
//                   </h4>
//                   <div className="flex flex-wrap gap-1.5">
//                     {analysisResult.missing_skills && analysisResult.missing_skills.length > 0 ? (
//                       analysisResult.missing_skills.map((skill, index) => (
//                         <SkillBadge key={index} skill={skill} isFound={false} />
//                       ))
//                     ) : (
//                       <span className="text-xs italic text-slate-450">All skills present!</span>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Right Column: AI Feedback Cards Grid */}
//             <div className="lg:col-span-2 space-y-6">
//               {analysisResult.ai_feedback && (
//                 <>
//                   {/* Summary */}
//                   {analysisResult.ai_feedback.summary && (
//                     <FeedbackCard type="summary" data={analysisResult.ai_feedback.summary} />
//                   )}

//                   {/* Strengths & Weaknesses */}
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     <FeedbackCard type="strengths" data={analysisResult.ai_feedback.strengths} />
//                     <FeedbackCard type="weaknesses" data={analysisResult.ai_feedback.weaknesses} />
//                   </div>

//                   {/* Recommendations */}
//                   {analysisResult.ai_feedback.resume_improvements && (
//                     <FeedbackCard type="improvements" data={analysisResult.ai_feedback.resume_improvements} />
//                   )}

//                   {/* Suggested Interview Questions */}
//                   {analysisResult.ai_feedback.interview_questions && (
//                     <FeedbackCard type="questions" data={analysisResult.ai_feedback.interview_questions} />
//                   )}
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Recharts Analytics Panel */}
//       {allCandidates.length > 0 && (
//         <div className="border-t border-slate-200 dark:border-slate-800 pt-8 space-y-6">
//           <div className="flex items-center gap-2">
//             <TrendingUp className="h-5 w-5 text-indigo-500" />
//             <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
//               Database Analytics & Insights
//             </h2>
//           </div>
//           <DashboardCharts candidates={allCandidates} />
//         </div>
//       )}
//     </motion.div>
//   );
// };

// export default Dashboard;







import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

import {
  Users,
  Award,
  TrendingUp,
  Sparkles,
  FileText,
  ClipboardCheck,
  CheckCircle2,
  Activity,
} from "lucide-react";

import UploadForm from "../components/UploadForm";
import JobDescriptionForm from "../components/JobDescriptionForm";
import MatchResult from "../components/MatchResult";
import FeedbackCard from "../components/FeedbackCard";
import DashboardCharts from "../components/DashboardCharts";
import RecruiterTimeline, {
  addRecruiterLog,
} from "../components/RecruiterTimeline";

import {
  // uploadResume,
  parseResume,
  getResumeSkills,
  // matchResume,
  getCandidateStats,
  getCandidates,
} from "../Services/api";

import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {

  /*************************************************
   *
   * CONTEXT
   *
   *************************************************/

  const { addToast } = useToast();
  const { user } = useAuth();

  /*************************************************
   *
   * RESUME STATE
   *
   *************************************************/

  const [uploadedFilename, setUploadedFilename] = useState("");

  const [resumePreview, setResumePreview] = useState("");

  const [resumeSkills, setResumeSkills] = useState([]);

  const [uploadLoading, setUploadLoading] = useState(false);

  /*************************************************
   *
   * ANALYSIS
   *
   *************************************************/

  const [analysisLoading, setAnalysisLoading] = useState(false);

  const [analysisResult, setAnalysisResult] = useState(null);

  /*************************************************
   *
   * DASHBOARD DATA
   *
   *************************************************/

  const [stats, setStats] = useState({

    total_candidates: 0,

    highest_match_score: 0,

    average_match_score: 0,

    lowest_match_score: 0,

  });

  const [recentCandidates, setRecentCandidates] = useState([]);

  const [dashboardLoading, setDashboardLoading] = useState(true);

  /*************************************************
   *
   * GREETING
   *
   *************************************************/

  const greeting = () => {

    const hour = new Date().getHours();

    if (hour < 12) return "Good Morning";

    if (hour < 17) return "Good Afternoon";

    return "Good Evening";

  };

  /*************************************************
   *
   * LOAD DASHBOARD
   *
   *************************************************/

  const loadDashboard = useCallback(async () => {

    try {

      setDashboardLoading(true);

      const [statsData, candidates] = await Promise.all([

        getCandidateStats(),

        getCandidates(),

      ]);

      setStats(statsData);

      setRecentCandidates(candidates.slice(0, 5));

    }

    catch (error) {

      console.error(error);

      addToast(

        "Failed to load dashboard.",

        "error"

      );

    }

    finally {

      setDashboardLoading(false);

    }

  }, [addToast]);

  /*************************************************
   *
   * AFTER RESUME UPLOAD
   *
   *************************************************/

  const handleResumeUpload = async (filename) => {

    try {

      setUploadLoading(true);

      setUploadedFilename(filename);

      const [resume, skills] = await Promise.all([

        parseResume(),

        getResumeSkills(),

      ]);

      setResumePreview(resume.text);

      setResumeSkills(skills.skills);

      addRecruiterLog(

        "Resume uploaded successfully."

      );

      addToast(

        "Resume parsed successfully.",

        "success"

      );

    }

    catch (error) {

      console.error(error);

      addToast(

        "Unable to parse resume.",

        "error"

      );

    }

    finally {

      setUploadLoading(false);

    }

  };

  /*************************************************
   *
   * ANALYSIS START
   *
   *************************************************/

  const handleAnalysisStart = () => {

    setAnalysisLoading(true);

    addRecruiterLog(

      "AI analysis started."

    );

  };

  /*************************************************
   *
   * ANALYSIS COMPLETE
   *
   *************************************************/

  const handleAnalysisSuccess = (data) => {

    setAnalysisResult(data);

    setAnalysisLoading(false);

    addRecruiterLog(

      "Resume matched successfully."

    );

    loadDashboard();

  };

  /*************************************************
   *
   * LOAD ON START
   *
   *************************************************/

  useEffect(() => {

    loadDashboard();

  }, [loadDashboard]);

  /*************************************************
   *
   * PAGE ANIMATION
   *
   *************************************************/

  const pageVariants = {

    hidden: {

      opacity: 0,

      y: 20,

    },

    visible: {

      opacity: 1,

      y: 0,

      transition: {

        duration: 0.45,

      },

    },

  };

  return (
  <motion.div
    variants={pageVariants}
    initial="hidden"
    animate="visible"
    className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6"
  >

    {/* =========================
        HERO SECTION
    ========================== */}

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

          <Sparkles
            size={170}
            className="text-white/20"
          />

        </div>

      </div>

    </div>

    {/* =========================
          KPI CARDS
    ========================== */}

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">

      {/* Candidates */}

      <motion.div

        whileHover={{ scale: 1.03 }}

        className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"

      >

        <div className="flex justify-between items-center">

          <div>

            <p className="text-gray-500 text-sm">

              Total Candidates

            </p>

            <h2 className="text-4xl font-bold mt-2">

              {stats.total_candidates}

            </h2>

          </div>

          <div className="space-y-6">

    {/* Summary */}

    <div className="rounded-xl bg-gray-100 dark:bg-gray-900 p-5">

        <h3 className="font-semibold mb-2">
            Summary
        </h3>

        <p>
            {analysisResult?.ai_feedback?.summary}
        </p>

    </div>

    {/* Strengths */}

    <div className="rounded-xl bg-green-50 dark:bg-green-900/20 p-5">

        <h3 className="font-semibold mb-3 text-green-600">
            Strengths
        </h3>

        <ul className="list-disc pl-5 space-y-2">

            {analysisResult?.ai_feedback?.strengths?.map((item, index) => (

                <li key={index}>{item}</li>

            ))}

        </ul>

    </div>

    {/* Weaknesses */}

    <div className="rounded-xl bg-red-50 dark:bg-red-900/20 p-5">

        <h3 className="font-semibold mb-3 text-red-600">
            Weaknesses
        </h3>

        <ul className="list-disc pl-5 space-y-2">

            {analysisResult.ai_feedback?.weaknesses?.map((item, index) => (

                <li key={index}>{item}</li>

            ))}

        </ul>

    </div>

    {/* Resume Improvements */}

    <div className="rounded-xl bg-blue-50 dark:bg-blue-900/20 p-5">

        <h3 className="font-semibold mb-3 text-blue-600">
            Resume Improvements
        </h3>

        <ul className="list-disc pl-5 space-y-2">

            {analysisResult.ai_feedback?.resume_improvements?.map((item, index) => (

                <li key={index}>{item}</li>

            ))}

        </ul>

    </div>

    {/* Interview Questions */}

    <div className="rounded-xl bg-yellow-50 dark:bg-yellow-900/20 p-5">

        <h3 className="font-semibold mb-3 text-yellow-600">
            Interview Questions
        </h3>

        <ul className="list-disc pl-5 space-y-2">

            {analysisResult?.ai_feedback?.interview_questions?.map((item, index) => (

                <li key={index}>{item}</li>

            ))}

        </ul>

    </div>

</div>
        </div>

      </motion.div>

      {/* Highest */}

      <motion.div

        whileHover={{ scale: 1.03 }}

        className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"

      >

        <div className="flex justify-between items-center">

          <div>

            <p className="text-gray-500 text-sm">

              Highest Match

            </p>

            <h2 className="text-4xl font-bold mt-2 text-green-600">

              {stats.highest_match_score}%

            </h2>

          </div>

          <div className="bg-green-100 dark:bg-green-900 p-4 rounded-2xl">

            <Award
              className="text-green-600 dark:text-green-300"
              size={28}
            />

          </div>

        </div>

      </motion.div>

      {/* Average */}

      <motion.div

        whileHover={{ scale: 1.03 }}

        className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"

      >

        <div className="flex justify-between items-center">

          <div>

            <p className="text-gray-500 text-sm">

              Average Match

            </p>

            <h2 className="text-4xl font-bold mt-2 text-yellow-600">

              {stats.average_match_score}%

            </h2>

          </div>

          <div className="bg-yellow-100 dark:bg-yellow-900 p-4 rounded-2xl">

            <TrendingUp
              className="text-yellow-600 dark:text-yellow-300"
              size={28}
            />

          </div>

        </div>

      </motion.div>

      {/* Resume */}

      <motion.div

        whileHover={{ scale: 1.03 }}

        className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"

      >

        <div className="flex justify-between items-center">

          <div>

            <p className="text-gray-500 text-sm">

              Uploaded Resume

            </p>

            <h2 className="text-lg font-semibold mt-2 truncate">

              {uploadedFilename || "No Resume"}

            </h2>

          </div>

          <div className="bg-purple-100 dark:bg-purple-900 p-4 rounded-2xl">

            <FileText
              className="text-purple-600 dark:text-purple-300"
              size={28}
            />

          </div>

        </div>

      </motion.div>

    </div>

    {/* =========================
        ATS WORKSPACE
        (Part 3 Starts Here)
    ========================= */}

    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-8">

          {/* =========================
            LEFT COLUMN
      ========================= */}

      <div className="space-y-6">

        {/* Upload Resume */}

        <motion.div

          initial={{ opacity: 0, x: -20 }}

          animate={{ opacity: 1, x: 0 }}

          transition={{ duration: 0.4 }}

          className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"

        >

          <div className="flex items-center gap-3 mb-5">

            <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-xl">

              <FileText
                className="text-blue-600 dark:text-blue-300"
              />

            </div>

            <div>

              <h2 className="text-xl font-semibold">

                Upload Resume

              </h2>

              <p className="text-sm text-gray-500">

                Upload candidate resume for AI screening

              </p>

            </div>

          </div>

          <UploadForm

            onUploadSuccess={handleResumeUpload}

          />

        </motion.div>

        {/* Resume Preview */}

        {uploadedFilename && (

          <motion.div

            initial={{ opacity: 0 }}

            animate={{ opacity: 1 }}

            className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"

          >

            <div className="flex items-center gap-3 mb-5">

              <div className="bg-indigo-100 dark:bg-indigo-900 p-3 rounded-xl">

                <ClipboardCheck
                  className="text-indigo-600 dark:text-indigo-300"
                />

              </div>

              <div>

                <h2 className="text-xl font-semibold">

                  Resume Preview

                </h2>

                <p className="text-sm text-gray-500">

                  Extracted content from uploaded PDF

                </p>

              </div>

            </div>

            <div className="rounded-xl bg-gray-100 dark:bg-gray-900 p-5 max-h-72 overflow-y-auto">

              <pre className="whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-300">

                {resumePreview || "Parsing resume..."}

              </pre>

            </div>

          </motion.div>

        )}

        {/* Extracted Skills */}

        {resumeSkills.length > 0 && (

          <motion.div

            initial={{ opacity: 0 }}

            animate={{ opacity: 1 }}

            className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"

          >

            <div className="flex items-center gap-3 mb-5">

              <div className="bg-green-100 dark:bg-green-900 p-3 rounded-xl">

                <CheckCircle2
                  className="text-green-600 dark:text-green-300"
                />

              </div>

              <div>

                <h2 className="text-xl font-semibold">

                  Extracted Skills

                </h2>

                <p className="text-sm text-gray-500">

                  AI detected these skills

                </p>

              </div>

            </div>

            <div className="flex flex-wrap gap-3">

              {resumeSkills.map((skill, index) => (

                <span

                  key={index}

                  className="px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-sm font-medium"

                >

                  {skill}

                </span>

              ))}

            </div>

          </motion.div>

        )}

      </div>

      {/* =========================
            RIGHT COLUMN
      ========================= */}

      <div className="space-y-6">

        {/* Job Description */}

        <motion.div

          initial={{ opacity: 0, x: 20 }}

          animate={{ opacity: 1, x: 0 }}

          transition={{ duration: 0.4 }}

          className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"

        >

          <div className="flex items-center gap-3 mb-5">

            <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-xl">

              <Activity
                className="text-purple-600 dark:text-purple-300"
              />

            </div>

            <div>

              <h2 className="text-xl font-semibold">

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

            {/* =========================
            AI PROCESSING
        ========================= */}

        {analysisLoading && (

          <motion.div

            initial={{ opacity: 0 }}

            animate={{ opacity: 1 }}

            className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"

          >

            <div className="flex items-center gap-3 mb-6">

              <Sparkles
                className="text-blue-600 animate-pulse"
                size={30}
              />

              <h2 className="text-xl font-semibold">

                AI Processing Resume...

              </h2>

            </div>

            <div className="space-y-5">

              <div className="flex items-center gap-3">

                <CheckCircle2 className="text-green-500" />

                <span>Parsing Resume</span>

              </div>

              <div className="flex items-center gap-3">

                <CheckCircle2 className="text-green-500" />

                <span>Extracting Skills</span>

              </div>

              <div className="flex items-center gap-3">

                <CheckCircle2 className="text-green-500" />

                <span>Generating Embeddings</span>

              </div>

              <div className="flex items-center gap-3">

                <CheckCircle2 className="text-green-500" />

                <span>Calculating Semantic Similarity</span>

              </div>

              <div className="flex items-center gap-3">

                <Sparkles className="text-yellow-500 animate-spin" />

                <span>Gemini AI Evaluation</span>

              </div>

            </div>

          </motion.div>

        )}

        {/* =========================
            ANALYSIS RESULT
        ========================= */}

        {analysisResult && (

          <motion.div

            initial={{ opacity: 0, y: 30 }}

            animate={{ opacity: 1, y: 0 }}

            transition={{ duration: 0.4 }}

            className="space-y-6"

          >

            {/* Match Score */}

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6">

              <div className="flex justify-between items-center">

                <div>

                  <h2 className="text-2xl font-bold">

                    Resume Match Score

                  </h2>

                  <p className="text-gray-500 mt-2">

                    AI compatibility score

                  </p>

                </div>

                <div

                  className={`text-5xl font-bold ${
                    analysisResult.match_score >= 80
                      ? "text-green-600"
                      : analysisResult.match_score >= 60
                      ? "text-yellow-500"
                      : "text-red-500"
                  }`}

                >

                  {analysisResult.match_score}%

                </div>

              </div>

            </div>

            {/* Recommendation */}

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6">

              <h2 className="text-xl font-semibold mb-4">

                Recommendation

              </h2>

              <div

                className={`rounded-xl px-5 py-4 font-semibold text-lg ${
                  analysisResult.match_score >= 80
                    ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300"
                    : analysisResult.match_score >= 60
                    ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300"
                    : "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300"
                }`}

              >

                {analysisResult.match_score >= 80
                  ? "⭐⭐⭐⭐⭐ Excellent Candidate"
                  : analysisResult.match_score >= 60
                  ? "⭐⭐⭐⭐ Good Candidate"
                  : "⭐⭐ Needs Improvement"}

              </div>

            </div>

            {/* Skills */}

            <div className="grid md:grid-cols-2 gap-6">

              {/* Found */}

              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6">

                <h2 className="text-xl font-semibold mb-5 text-green-600">

                  Skills Found

                </h2>

                <div className="flex flex-wrap gap-3">

                  {analysisResult.skills_found?.map((skill, index) => (

                    <span

                      key={index}

                      className="bg-green-100 dark:bg-green-900 px-4 py-2 rounded-full text-green-700 dark:text-green-300"

                    >

                      {skill}

                    </span>

                  ))}

                </div>

              </div>

              {/* Missing */}

              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6">

                <h2 className="text-xl font-semibold mb-5 text-red-600">

                  Missing Skills

                </h2>

                <div className="flex flex-wrap gap-3">

                  {analysisResult.missing_skills?.length > 0 ? (

                    analysisResult.missing_skills.map((skill, index) => (

                      <span

                        key={index}

                        className="bg-red-100 dark:bg-red-900 px-4 py-2 rounded-full text-red-700 dark:text-red-300"

                      >

                        {skill}

                      </span>

                    ))

                  ) : (

                    <p className="text-green-600">

                      No missing skills 🎉

                    </p>

                  )}

                </div>

              </div>

            </div>

            {/* Gemini Feedback */}

       {/* Gemini Feedback */}

<div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6">

    <h2 className="text-xl font-semibold mb-4">

        Gemini AI Feedback

    </h2>

    <pre className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg overflow-auto text-sm">

        {JSON.stringify(analysisResult.ai_feedback, null, 2)}

    </pre>

</div>

          </motion.div>

        )}

          {/* =========================
            DASHBOARD CHARTS
        ========================= */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"
        >

          <div className="flex items-center gap-3 mb-5">

            <TrendingUp
              className="text-blue-600"
              size={26}
            />

            <h2 className="text-xl font-semibold">

              Dashboard Analytics

            </h2>

          </div>

          <DashboardCharts

            stats={stats}

            candidates={recentCandidates}

          />

        </motion.div>

        {/* =========================
            RECENT SCREENINGS
        ========================= */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"
        >

          <div className="flex items-center gap-3 mb-6">

            <Users
              className="text-indigo-600"
              size={26}
            />

            <h2 className="text-xl font-semibold">

              Recent Screenings

            </h2>

          </div>

          {

            recentCandidates.length === 0 ?

            (

              <div className="text-center py-10">

                <FileText
                  size={50}
                  className="mx-auto text-gray-400"
                />

                <p className="mt-4 text-gray-500">

                  No candidates screened yet.

                </p>

              </div>

            )

            :

            (

              <div className="space-y-4">

                {

                  recentCandidates.map((candidate, index) => (

                    <motion.div

                      key={candidate._id || index}

                      whileHover={{ scale: 1.02 }}

                      className="border dark:border-gray-700 rounded-xl p-4 flex justify-between items-center"

                    >

                      <div>

                        <h3 className="font-semibold">

                          {candidate.resume_filename}

                        </h3>

                        <p className="text-sm text-gray-500">

                          {candidate.created_at
                            ? new Date(
                                candidate.created_at
                              ).toLocaleDateString()
                            : "Recently"}

                        </p>

                      </div>

                      <div>

                        <span

                          className={`px-4 py-2 rounded-full font-semibold ${
                            candidate.match_score >= 80
                              ? "bg-green-100 text-green-700"
                              : candidate.match_score >= 60
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-red-100 text-red-700"
                          }`}

                        >

                          {candidate.match_score}%

                        </span>

                      </div>

                    </motion.div>

                  ))

                }

              </div>

            )

          }

        </motion.div>

        {/* =========================
            RECRUITER ACTIVITY
        ========================= */}

        <motion.div

          initial={{ opacity: 0 }}

          animate={{ opacity: 1 }}

          transition={{ delay: 0.4 }}

          className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"

        >

          <div className="flex items-center gap-3 mb-6">

            <Activity
              className="text-green-600"
              size={26}
            />

            <h2 className="text-xl font-semibold">

              Recruiter Activity

            </h2>

          </div>

          <RecruiterTimeline />

        </motion.div>

        </div>
</div>
    {/* =========================
        FOOTER
    ========================= */}

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="mt-12"
    >
      <div className="rounded-2xl bg-white dark:bg-gray-800 shadow-md p-6">

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          <div>

            <h2 className="text-lg font-semibold">

              ScreenAI Dashboard

            </h2>

            <p className="text-gray-500 text-sm mt-1">

              AI Powered Resume Screening & Candidate Matching Platform

            </p>

          </div>

          <div className="flex items-center gap-3">

            <div className="text-right">

              <p className="text-sm font-medium">

                Logged in as

              </p>

              <p className="text-blue-600 dark:text-blue-400">

                {user?.name || "Recruiter"}

              </p>

            </div>

            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white text-lg font-bold">

              {(user?.name || "R").charAt(0).toUpperCase()}

            </div>

          </div>

        </div>

        <div className="border-t dark:border-gray-700 mt-6 pt-5 text-center text-xs text-gray-500">

          © {new Date().getFullYear()} ScreenAI • Built with FastAPI, React, MongoDB & Gemini AI

        </div>

      </div>
    </motion.div>

  </motion.div>
);

};

export default Dashboard;

        
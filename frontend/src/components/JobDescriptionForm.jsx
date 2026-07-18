import React, { useState } from "react";
import { matchResume } from "../api/api";
import { useToast } from "../context/ToastContext";

const JobDescriptionForm = ({
  resumeFilename,
  onAnalysisStart,
  onAnalysisSuccess,
}) => {
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const { addToast } = useToast();

  const wordCount = jobDescription
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resumeFilename) {
      addToast("Please upload a resume first.", "error");
      return;
    }

    if (!jobDescription.trim()) {
      addToast("Please enter a job description.", "error");
      return;
    }

    setLoading(true);

    if (onAnalysisStart) {
      onAnalysisStart();
    }

    try {
      const data = await matchResume(jobDescription);

      addToast("AI Analysis Completed Successfully!", "success");

      if (onAnalysisSuccess) {
        onAnalysisSuccess(data);
      }

      setJobDescription("");
    } catch (err) {
      console.error(err);

      addToast(
        err.response?.data?.detail ||
          "Failed to analyze resume. Please try again.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 p-5 shadow-sm">

      {/* Header */}

      <div className="flex items-center justify-between mb-4">

        <h2 className="text-base font-semibold text-gray-800 dark:text-gray-100">
          Target Job Description
        </h2>

        {resumeFilename ? (
          <span className="text-xs bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 px-3 py-1 rounded-full truncate max-w-[220px]">
            {resumeFilename}
          </span>
        ) : (
          <span className="text-xs text-red-500 font-medium">
            Upload a resume first
          </span>
        )}

      </div>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Textarea */}

        <div>

          <textarea
            id="jd-textarea"
            rows={8}
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            disabled={loading || !resumeFilename}
            placeholder={`Example:

Machine Learning Engineer

Requirements:
• Python
• SQL
• FastAPI
• Docker
• AWS
• Machine Learning
• TensorFlow / PyTorch
• Git
• REST APIs
• 2+ Years Experience`}
            className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 p-4 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 resize-y outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
          />

          <div className="flex justify-between mt-2 text-xs text-gray-500 dark:text-gray-400">

            <span>
              {jobDescription.length} Characters
            </span>

            <span>
              {wordCount} Words
            </span>

          </div>

        </div>

        {/* Analyze Button */}

        <button
          type="submit"
          disabled={
            loading ||
            !resumeFilename ||
            !jobDescription.trim()
          }
          className={`w-full rounded-xl py-3 text-white font-medium transition-all ${
            loading ||
            !resumeFilename ||
            !jobDescription.trim()
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading
            ? "🤖 AI is Analyzing Resume..."
            : "Start AI Analysis"}
        </button>

      </form>
    </div>
  );
};

export default JobDescriptionForm;
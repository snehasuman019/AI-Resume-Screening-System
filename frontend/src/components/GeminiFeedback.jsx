import React from "react";

const GeminiFeedback = ({ analysisResult }) => {
  const feedback = analysisResult?.ai_feedback;

  if (!feedback) return null;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 mt-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
        Gemini AI Feedback
      </h2>

      <div className="space-y-6">
        {/* Summary */}
        <div className="rounded-xl bg-gray-100 dark:bg-gray-900 p-5">
          <h3 className="font-semibold mb-2 text-gray-800 dark:text-gray-200">
            Summary
          </h3>
          <p className="text-gray-700 dark:text-gray-300">
            {feedback?.summary || "No summary provided."}
          </p>
        </div>

        {/* Strengths */}
        <div className="rounded-xl bg-green-50 dark:bg-green-900/20 p-5 border border-green-100 dark:border-green-900/50">
          <h3 className="font-semibold mb-3 text-green-700 dark:text-green-400">
            Strengths
          </h3>
          {feedback?.strengths && feedback.strengths.length > 0 ? (
            <ul className="list-disc pl-5 space-y-2 text-green-900 dark:text-green-300">
              {feedback.strengths.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          ) : (
            <p className="text-green-800 dark:text-green-400 italic">No specific strengths identified.</p>
          )}
        </div>

        {/* Weaknesses */}
        <div className="rounded-xl bg-red-50 dark:bg-red-900/20 p-5 border border-red-100 dark:border-red-900/50">
          <h3 className="font-semibold mb-3 text-red-700 dark:text-red-400">
            Identified Gaps / Weaknesses
          </h3>
          {feedback?.weaknesses && feedback.weaknesses.length > 0 ? (
            <ul className="list-disc pl-5 space-y-2 text-red-900 dark:text-red-300">
              {feedback.weaknesses.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          ) : (
            <p className="text-red-800 dark:text-red-400 italic">No major gaps identified.</p>
          )}
        </div>

        {/* Resume Improvements */}
        <div className="rounded-xl bg-blue-50 dark:bg-blue-900/20 p-5 border border-blue-100 dark:border-blue-900/50">
          <h3 className="font-semibold mb-3 text-blue-700 dark:text-blue-400">
            Recommendations for Improvement
          </h3>
          {feedback?.resume_improvements && feedback.resume_improvements.length > 0 ? (
            <ul className="list-disc pl-5 space-y-2 text-blue-900 dark:text-blue-300">
              {feedback.resume_improvements.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          ) : (
            <p className="text-blue-800 dark:text-blue-400 italic">No specific improvements suggested.</p>
          )}
        </div>

        {/* Interview Questions */}
        <div className="rounded-xl bg-yellow-50 dark:bg-yellow-900/20 p-5 border border-yellow-100 dark:border-yellow-900/50">
          <h3 className="font-semibold mb-3 text-yellow-700 dark:text-yellow-400">
            Suggested Interview Questions
          </h3>
          {feedback?.interview_questions && feedback.interview_questions.length > 0 ? (
            <ul className="list-disc pl-5 space-y-2 text-yellow-900 dark:text-yellow-300">
              {feedback.interview_questions.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          ) : (
            <p className="text-yellow-800 dark:text-yellow-400 italic">No interview questions generated.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default GeminiFeedback;

import React from "react";
import SkillBadge from "./SkillBadge";

const MatchResult = ({ analysisResult }) => {
  if (!analysisResult) return null;

  const score = analysisResult?.match_score || 0;

  return (
    <>
      {/* Match Score */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">Resume Match Score</h2>
            <p className="text-gray-500 mt-2">AI compatibility score</p>
          </div>
          <div
            className={`text-5xl font-bold ${
              score >= 80
                ? "text-green-600"
                : score >= 60
                ? "text-yellow-500"
                : "text-red-500"
            }`}
          >
            {score}%
          </div>
        </div>
      </div>

      {/* Recommendation */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Recommendation</h2>
        <div
          className={`rounded-xl px-5 py-4 font-semibold text-lg ${
            score >= 80
              ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300"
              : score >= 60
              ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300"
              : "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300"
          }`}
        >
          {score >= 80
            ? "⭐⭐⭐⭐⭐ Excellent Candidate"
            : score >= 60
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
            {analysisResult?.skills_found?.map((skill, index) => (
              <SkillBadge key={index} skill={skill} isFound={true} />
            ))}
            {!analysisResult?.skills_found?.length && (
              <p className="text-gray-500 italic">No matching skills found.</p>
            )}
          </div>
        </div>

        {/* Missing */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-semibold mb-5 text-red-600">
            Missing Skills
          </h2>
          <div className="flex flex-wrap gap-3">
            {analysisResult?.missing_skills?.length > 0 ? (
              analysisResult?.missing_skills?.map((skill, index) => (
                <SkillBadge key={index} skill={skill} isFound={false} />
              ))
            ) : (
              <p className="text-green-600">No missing skills 🎉</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default MatchResult;

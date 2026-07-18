import React from "react";
import { motion } from "framer-motion";
import { Users, FileText } from "lucide-react";

const RecentCandidates = ({ recentCandidates }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6">
      <div className="flex items-center gap-3 mb-6">
        <Users className="text-indigo-600 dark:text-indigo-400" size={26} />
        <h2 className="text-xl font-semibold">Recent Screenings</h2>
      </div>

      {recentCandidates?.length === 0 ? (
        <div className="text-center py-10">
          <FileText size={50} className="mx-auto text-gray-400" />
          <p className="mt-4 text-gray-500">No candidates screened yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {recentCandidates?.map((candidate, index) => (
            <motion.div
              key={candidate._id || index}
              whileHover={{ scale: 1.02 }}
              className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 flex justify-between items-center"
            >
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 truncate max-w-[200px]">
                  {candidate?.resume_filename || "Unknown Resume"}
                </h3>
                <p className="text-sm text-gray-500">
                  {candidate?.created_at
                    ? new Date(candidate.created_at).toLocaleDateString()
                    : "Recently"}
                </p>
              </div>
              <div>
                <span
                  className={`px-4 py-2 rounded-full font-semibold ${
                    (candidate?.match_score || 0) >= 80
                      ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300"
                      : (candidate?.match_score || 0) >= 60
                      ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300"
                      : "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300"
                  }`}
                >
                  {candidate?.match_score || 0}%
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentCandidates;

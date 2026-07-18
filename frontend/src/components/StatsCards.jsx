import React from "react";
import { motion } from "framer-motion";
import { Users, Award, TrendingUp, FileText } from "lucide-react";

const StatsCards = ({ stats, uploadedFilename }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">
      {/* Candidates */}
      <motion.div
        whileHover={{ scale: 1.03 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"
      >
        <div className="flex justify-between items-center">
          <div>
            <p className="text-gray-500 text-sm">Total Candidates</p>
            <h2 className="text-4xl font-bold mt-2">
              {stats?.total_candidates || 0}
            </h2>
          </div>
          <div className="bg-blue-100 dark:bg-blue-900 p-4 rounded-2xl">
            <Users className="text-blue-600 dark:text-blue-300" size={28} />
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
            <p className="text-gray-500 text-sm">Highest Match</p>
            <h2 className="text-4xl font-bold mt-2 text-green-600">
              {stats?.highest_match_score || 0}%
            </h2>
          </div>
          <div className="bg-green-100 dark:bg-green-900 p-4 rounded-2xl">
            <Award className="text-green-600 dark:text-green-300" size={28} />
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
            <p className="text-gray-500 text-sm">Average Match</p>
            <h2 className="text-4xl font-bold mt-2 text-yellow-600">
              {stats?.average_match_score || 0}%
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
            <p className="text-gray-500 text-sm">Uploaded Resume</p>
            <h2 className="text-lg font-semibold mt-2 truncate max-w-[150px]">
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
  );
};

export default StatsCards;

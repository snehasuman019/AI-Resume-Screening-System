import React from "react";
import { motion } from "framer-motion";
import { FileText, ClipboardCheck, CheckCircle2 } from "lucide-react";
import UploadForm from "./UploadForm";

const ResumeSection = ({
  uploadedFilename,
  resumePreview,
  resumeSkills,
  onResumeUpload,
}) => {
  return (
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
            <FileText className="text-blue-600 dark:text-blue-300" />
          </div>
          <div>
            <h2 className="text-xl font-semibold">Upload Resume</h2>
            <p className="text-sm text-gray-500">
              Upload candidate resume for AI screening
            </p>
          </div>
        </div>
        <UploadForm onUploadSuccess={onResumeUpload} />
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
              <ClipboardCheck className="text-indigo-600 dark:text-indigo-300" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">Resume Preview</h2>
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
      {resumeSkills && resumeSkills.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="bg-green-100 dark:bg-green-900 p-3 rounded-xl">
              <CheckCircle2 className="text-green-600 dark:text-green-300" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">Extracted Skills</h2>
              <p className="text-sm text-gray-500">AI detected these skills</p>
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
  );
};

export default ResumeSection;

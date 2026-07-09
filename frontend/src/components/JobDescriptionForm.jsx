import React, { useState } from 'react';
import { matchResume } from '../api/api';
import { useToast } from '../context/ToastContext';

const JobDescriptionForm = ({ resumeFilename, onAnalysisStart, onAnalysisSuccess }) => {
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!jobDescription.trim()) {
      addToast('Please enter a job description.', 'error');
      return;
    }

    setLoading(true);
    if (onAnalysisStart) onAnalysisStart();

    try {
      const data = await matchResume(jobDescription);
      addToast('Analysis completed successfully!', 'success');
      if (onAnalysisSuccess) onAnalysisSuccess(data);
    } catch (err) {
      console.error(err);
      addToast(err.response?.data?.detail || 'Failed to analyze resume. Please try again.', 'error');
      setLoading(false);
    }
  };

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-medium text-gray-700 dark:text-gray-200">
          Job Description
        </h2>
        <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded-lg truncate max-w-[180px]">
          {resumeFilename}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <textarea
            id="jd-textarea"
            rows="6"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            disabled={loading}
            placeholder="Paste the full job description here — include required skills, responsibilities, years of experience, and qualifications..."
            className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-3 text-sm outline-none transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 resize-y"
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {jobDescription.length} characters
          </p>
        </div>

        <button
          type="submit"
          disabled={loading || !jobDescription.trim()}
          className={`w-full bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 rounded-lg transition-colors ${
            loading || !jobDescription.trim() ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {loading ? 'Analyzing...' : 'Analyze & Match'}
        </button>
      </form>
    </div>
  );
};

export default JobDescriptionForm;

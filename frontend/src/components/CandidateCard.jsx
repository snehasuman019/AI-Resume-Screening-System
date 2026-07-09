import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';

const CandidateCard = ({ candidate, onDeletePress }) => {
  const navigate = useNavigate();
  const { _id, resume_filename, match_score, created_at, skills_found = [], missing_skills = [], ai_feedback = {} } = candidate;

  // Format Date
  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch (e) {
      return dateStr;
    }
  };

  const allSkills = [...skills_found.map(s => ({ name: s, found: true })), ...missing_skills.map(s => ({ name: s, found: false }))];

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 p-4 shadow-sm hover:shadow transition-shadow flex flex-col justify-between h-full">
      <div>
        {/* Top: filename + score */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3
            className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate"
            title={resume_filename}
          >
            {resume_filename}
          </h3>
          <span className="shrink-0 text-xs bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 px-2 py-0.5 rounded-lg">
            {match_score}%
          </span>
        </div>

        {/* Upload date */}
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
          {formatDate(created_at)}
        </p>

        {/* AI Summary Preview */}
        {ai_feedback?.summary && (
          <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed mb-3">
            {ai_feedback.summary}
          </p>
        )}

        {/* Skills preview */}
        {allSkills.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {allSkills.slice(0, 3).map((skill, index) => (
              <span
                key={index}
                className={`text-xs px-1.5 py-0.5 rounded-lg ${
                  skill.found
                    ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                    : 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400'
                }`}
              >
                {skill.name}
              </span>
            ))}
            {allSkills.length > 3 && (
              <span className="text-xs text-gray-500 dark:text-gray-400 px-1">
                +{allSkills.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>

      {/* Footer buttons */}
      <div className="flex items-center gap-2 pt-3 border-t border-gray-100 dark:border-gray-700 mt-auto">
        <button
          onClick={() => navigate(`/candidate/${_id}`)}
          className="flex-1 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm px-4 py-2 rounded-lg transition-colors"
        >
          View Details
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (onDeletePress) {
              onDeletePress({ _id, resume_filename, match_score });
            }
          }}
          aria-label="Delete"
          className="flex items-center justify-center h-9 w-9 rounded-lg text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default CandidateCard;

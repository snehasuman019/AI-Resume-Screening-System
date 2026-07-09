import React, { useState } from 'react';
import { ChevronDown, Copy, Check } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const FeedbackCard = ({ type, data }) => {
  const { addToast } = useToast();
  const [isOpen, setIsOpen] = useState(true);
  const [copied, setCopied] = useState(false);

  if (!data) return null;

  const configurations = {
    summary: {
      title: 'Summary',
      borderColor: 'border-l-blue-500',
    },
    strengths: {
      title: 'Key Strengths',
      borderColor: 'border-l-green-500',
    },
    weaknesses: {
      title: 'Identified Gaps',
      borderColor: 'border-l-red-500',
    },
    improvements: {
      title: 'Recommendations',
      borderColor: 'border-l-amber-500',
    },
    questions: {
      title: 'Interview Questions',
      borderColor: 'border-l-blue-400',
    },
  };

  const config = configurations[type];
  if (!config) return null;

  const isArray = Array.isArray(data);

  const handleCopy = (e) => {
    e.stopPropagation();

    let copyText = '';
    if (isArray) {
      copyText = data.map((item, idx) => `${idx + 1}. ${item}`).join('\n');
    } else {
      copyText = data;
    }

    navigator.clipboard.writeText(copyText);
    setCopied(true);
    addToast(`${config.title} copied to clipboard!`, 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 border-l-4 ${config.borderColor}`}>
      {/* Collapsible Header */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-2 cursor-pointer select-none"
      >
        <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">
          {config.title}
        </h3>

        <div className="flex items-center gap-2">
          {/* Copy Button */}
          <button
            onClick={handleCopy}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            title="Copy to clipboard"
          >
            {copied ? <Check className="h-4 w-4 text-green-600 dark:text-green-400" /> : <Copy className="h-4 w-4" />}
          </button>

          {/* Chevron */}
          <ChevronDown
            className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </div>
      </div>

      {/* Collapsible Body */}
      <div
        className={`overflow-hidden transition-all duration-200 ease-in-out ${
          isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="py-3 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
          {isArray ? (
            data.length > 0 ? (
              <ul className="space-y-2">
                {data.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400 dark:bg-gray-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-400 dark:text-gray-500 italic">None identified.</p>
            )
          ) : (
            <p className="whitespace-pre-wrap">{data}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default FeedbackCard;

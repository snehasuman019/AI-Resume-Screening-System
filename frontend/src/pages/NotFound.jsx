import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-bold text-gray-300 dark:text-gray-600">404</h1>
      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Page not found</p>
      <button
        onClick={() => navigate('/')}
        className="mt-6 bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg transition-colors"
      >
        Back to Dashboard
      </button>
    </div>
  );
};

export default NotFound;

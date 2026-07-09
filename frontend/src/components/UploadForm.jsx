import React, { useState, useRef } from 'react';
import { Upload } from 'lucide-react';
import { uploadResume } from '../api/api';
import { useToast } from '../context/ToastContext';

const UploadForm = ({ onUploadSuccess }) => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const fileInputRef = useRef(null);
  const { addToast } = useToast();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const validateAndSetFile = (selectedFile) => {
    if (!selectedFile) return;
    if (selectedFile.type !== 'application/pdf' && !selectedFile.name.toLowerCase().endsWith('.pdf')) {
      addToast('Only PDF files are allowed', 'error');
      return;
    }
    setFile(selectedFile);
    setUploaded(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) validateAndSetFile(e.dataTransfer.files[0]);
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files?.[0]) validateAndSetFile(e.target.files[0]);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;
    setLoading(true);
    try {
      const data = await uploadResume(file);
      setUploaded(true);
      addToast('Resume uploaded successfully!', 'success');
      if (onUploadSuccess) onUploadSuccess(data.filename);
    } catch (err) {
      console.error(err);
      addToast(err.response?.data?.detail || 'Failed to upload resume. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 p-4 shadow-sm">
      <h2 className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-3">
        Upload Resume
      </h2>

      <form onDragEnter={handleDrag} onDragOver={handleDrag} onDragLeave={handleDrag} onDrop={handleDrop} onSubmit={handleUpload} className="space-y-3">
        <input ref={fileInputRef} type="file" className="hidden" accept=".pdf" onChange={handleChange} disabled={loading} />

        {/* Drop Zone */}
        <div
          onClick={loading ? undefined : () => fileInputRef.current.click()}
          className={`flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-6 cursor-pointer transition-colors ${
            dragActive
              ? 'border-blue-400 bg-blue-50 dark:bg-blue-900/20'
              : 'border-gray-300 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-500'
          } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {file ? (
            <div className="flex flex-col items-center text-center">
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100 max-w-[200px] truncate">{file.name}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{(file.size / (1024 * 1024)).toFixed(2)} MB • PDF</p>
              {!uploaded && (
                <button type="button" onClick={(e) => { e.stopPropagation(); setFile(null); }} disabled={loading}
                  className="mt-2 text-xs text-red-600 dark:text-red-400 hover:underline">
                  Remove
                </button>
              )}
              {uploaded && <span className="mt-2 text-xs text-green-700 dark:text-green-400">Uploaded successfully</span>}
            </div>
          ) : (
            <div className="flex flex-col items-center text-center">
              <Upload className="h-5 w-5 text-gray-400 dark:text-gray-500 mb-2" />
              <p className="text-sm text-gray-600 dark:text-gray-300">Drag and drop your PDF here</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">or click to browse • PDF only</p>
            </div>
          )}
        </div>

        {/* Upload Button */}
        {file && !uploaded && (
          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 rounded-lg transition-colors ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {loading ? 'Uploading...' : 'Upload Resume'}
          </button>
        )}
      </form>
    </div>
  );
};

export default UploadForm;

'use client';

import { useState } from 'react';
import { Github, ArrowRight, Shield, CheckCircle } from 'lucide-react';

interface ScanFormProps {
  onSubmit: (repoUrl: string, branch: string) => void;
  isLoading: boolean;
}

export default function ScanForm({ onSubmit, isLoading }: ScanFormProps) {
  const [repoUrl, setRepoUrl] = useState('');
  const [branch, setBranch] = useState('main');
  const [errors, setErrors] = useState<{ repoUrl?: string; branch?: string }>({});

  const validateForm = (): boolean => {
    const newErrors: { repoUrl?: string; branch?: string } = {};

    if (!repoUrl.trim()) {
      newErrors.repoUrl = 'Repository URL is required';
    } else if (!repoUrl.match(/^https?:\/\/(www\.)?github\.com\/[\w-]+\/[\w.-]+\/?$/)) {
      newErrors.repoUrl = 'Please enter a valid GitHub repository URL';
    }

    if (!branch.trim()) {
      newErrors.branch = 'Branch name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(repoUrl.trim(), branch.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-card-hover p-10 border border-gray-200 animate-scale-in">
      <div className="mb-6">
        <label htmlFor="repoUrl" className="block text-sm font-bold text-gray-900 mb-3">
          GitHub Repository URL *
        </label>
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Github className={`h-5 w-5 transition-colors ${errors.repoUrl ? 'text-red-400' : 'text-gray-400 group-focus-within:text-primary'}`} />
          </div>
          <input
            type="text"
            id="repoUrl"
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
            placeholder="https://github.com/username/repository"
            className={`w-full pl-12 pr-4 py-4 border-2 rounded-xl font-medium transition-all duration-200 ${
              errors.repoUrl
                ? 'border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-100'
                : 'border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-100'
            } disabled:bg-gray-50 disabled:cursor-not-allowed`}
            disabled={isLoading}
          />
        </div>
        {errors.repoUrl && (
          <p className="mt-2 text-sm text-red-600 font-medium animate-slide-up">{errors.repoUrl}</p>
        )}
      </div>

      <div className="mb-8">
        <label htmlFor="branch" className="block text-sm font-bold text-gray-900 mb-3">
          Branch Name
        </label>
        <input
          type="text"
          id="branch"
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
          placeholder="main"
          className={`w-full px-4 py-4 border-2 rounded-xl font-medium transition-all duration-200 ${
            errors.branch
              ? 'border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-100'
              : 'border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-100'
          } disabled:bg-gray-50 disabled:cursor-not-allowed`}
          disabled={isLoading}
        />
        {errors.branch && (
          <p className="mt-2 text-sm text-red-600 font-medium animate-slide-up">{errors.branch}</p>
        )}
        <p className="mt-2 text-xs text-gray-500">Common branches: main, master, develop</p>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-bold py-5 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-glow hover:-translate-y-1 active:translate-y-0 text-lg"
      >
        {isLoading ? (
          <>
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
            <span>Scanning Repository...</span>
          </>
        ) : (
          <>
            <Shield className="w-6 h-6" />
            <span>Generate Security Report</span>
            <ArrowRight className="w-6 h-6" />
          </>
        )}
      </button>

      <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-600">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        <span>Scan typically completes in 2-5 minutes</span>
      </div>
    </form>
  );
}

// Made with Bob

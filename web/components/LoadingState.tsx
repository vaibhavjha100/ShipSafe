'use client';

import { Loader2, GitBranch, Search, FileSearch, FileText, Clock } from 'lucide-react';
import { ScanStage } from '@/lib/types';

interface LoadingStateProps {
  stage: ScanStage;
}

const stageConfig = {
  cloning: {
    icon: GitBranch,
    title: 'Cloning Repository',
    description: 'Downloading repository files...',
    progress: 25,
    estimatedTime: '10-15s',
    color: 'from-blue-500 to-cyan-500',
  },
  scanning: {
    icon: Search,
    title: 'Scanning Code',
    description: 'Analyzing files for security vulnerabilities...',
    progress: 50,
    estimatedTime: '15-20s',
    color: 'from-purple-500 to-pink-500',
  },
  analyzing: {
    icon: FileSearch,
    title: 'Analyzing Results',
    description: 'Processing findings and calculating security score...',
    progress: 75,
    estimatedTime: '5-10s',
    color: 'from-orange-500 to-red-500',
  },
  generating: {
    icon: FileText,
    title: 'Generating Report',
    description: 'Creating detailed security report...',
    progress: 95,
    estimatedTime: '5s',
    color: 'from-green-500 to-emerald-500',
  },
};

export default function LoadingState({ stage }: LoadingStateProps) {
  if (stage === 'idle' || stage === 'complete' || stage === 'error') {
    return null;
  }

  const config = stageConfig[stage];
  const Icon = config.icon;

  return (
    <div className="bg-white rounded-2xl shadow-card-hover p-12 border border-gray-100 animate-fade-in">
      <div className="max-w-2xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Circular Progress with Icon */}
          <div className="relative flex-shrink-0">
            {/* Outer glow ring */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className={`w-40 h-40 rounded-full bg-gradient-to-br ${config.color} opacity-20 animate-pulse`}></div>
            </div>
            
            {/* SVG Circular Progress */}
            <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 160 160">
              {/* Background circle */}
              <circle
                cx="80"
                cy="80"
                r="70"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="8"
              />
              {/* Progress circle */}
              <circle
                cx="80"
                cy="80"
                r="70"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 70}`}
                strokeDashoffset={`${2 * Math.PI * 70 * (1 - config.progress / 100)}`}
                className="transition-all duration-1000 ease-out"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" className="text-primary-500" stopColor="currentColor" />
                  <stop offset="100%" className="text-primary-600" stopColor="currentColor" />
                </linearGradient>
              </defs>
            </svg>
            
            {/* Icon and percentage in center */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <Icon className={`w-10 h-10 mb-2 bg-gradient-to-br ${config.color} bg-clip-text text-transparent animate-pulse`} />
              <span className="text-2xl font-bold text-gray-900">{config.progress}%</span>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 text-center md:text-left">
            {/* Title and Description */}
            <h3 className="text-3xl font-bold text-gray-900 mb-3 animate-slide-up">{config.title}</h3>
            <p className="text-lg text-gray-600 mb-6 animate-slide-up" style={{ animationDelay: '100ms' }}>{config.description}</p>

            {/* Estimated Time */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full mb-6 animate-slide-up" style={{ animationDelay: '200ms' }}>
              <Clock className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-600">Estimated time: <span className="font-semibold text-gray-900">{config.estimatedTime}</span></span>
            </div>

            {/* Stage Indicators */}
            <div className="flex justify-center md:justify-start gap-3 mb-4">
              {Object.entries(stageConfig).map(([s, cfg], index) => {
                const isActive = s === stage;
                const isComplete = cfg.progress < config.progress;
                
                return (
                  <div
                    key={s}
                    className="flex flex-col items-center gap-2 animate-scale-in"
                    style={{ animationDelay: `${300 + index * 100}ms` }}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? `bg-gradient-to-br ${cfg.color} shadow-glow`
                          : isComplete
                          ? 'bg-primary-100 border-2 border-primary-500'
                          : 'bg-gray-100 border-2 border-gray-300'
                      }`}
                    >
                      {isComplete ? (
                        <svg className="w-5 h-5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <cfg.icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                      )}
                    </div>
                    <span className={`text-xs font-medium ${isActive ? 'text-gray-900' : 'text-gray-500'}`}>
                      {cfg.title.split(' ')[0]}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Animated dots */}
            <div className="flex items-center justify-center md:justify-start gap-1 text-gray-400">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-sm">Processing</span>
              <span className="flex gap-1">
                <span className="animate-pulse" style={{ animationDelay: '0ms' }}>.</span>
                <span className="animate-pulse" style={{ animationDelay: '200ms' }}>.</span>
                <span className="animate-pulse" style={{ animationDelay: '400ms' }}>.</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Made with Bob

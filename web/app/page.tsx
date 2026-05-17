'use client';

import { useState } from 'react';
import { Shield, Github, Zap, CheckCircle, AlertTriangle } from 'lucide-react';
import ScanForm from '@/components/ScanForm';
import LoadingState from '@/components/LoadingState';
import ReportDisplay from '@/components/ReportDisplay';
import { ScanStage, ScanResponse } from '@/lib/types';

export default function Home() {
  const [scanStage, setScanStage] = useState<ScanStage>('idle');
  const [scanResults, setScanResults] = useState<ScanResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleScan = async (repoUrl: string, branch: string) => {
    setError(null);
    setScanResults(null);
    setScanStage('cloning');

    console.log('Starting scan for:', repoUrl, 'branch:', branch);

    try {
      // Start the API call
      const scanPromise = fetch('/api/scan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ repoUrl, branch }),
      });

      // Progress through stages with minimum time guarantees
      await new Promise(resolve => setTimeout(resolve, 2000));
      setScanStage('scanning');
      console.log('Stage: scanning');
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      setScanStage('analyzing');
      console.log('Stage: analyzing');
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      setScanStage('generating');
      console.log('Stage: generating');

      // Wait for API to complete
      console.log('Waiting for API response...');
      const response = await scanPromise;
      console.log('API response status:', response.status);
      
      const data: ScanResponse = await response.json();
      console.log('API response data:', data);

      if (!response.ok || !data.success) {
        throw new Error(data.error || `API error: ${response.status}`);
      }

      // Small delay to show 95% progress
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Complete with results
      console.log('Setting results and completing...');
      setScanResults(data);
      setScanStage('complete');
      console.log('Scan complete!');
    } catch (err: any) {
      console.error('Scan error:', err);
      setError(err.message || 'An error occurred during scanning');
      setScanStage('error');
    }
  };

  const handleReset = () => {
    setScanStage('idle');
    setScanResults(null);
    setError(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Header */}
      <header className="border-b glass sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Shield className="w-8 h-8 text-primary animate-pulse-slow" />
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse-slow"></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold gradient-text">ShipSafe</h1>
                <span className="text-xs text-gray-500 hidden sm:inline">Security Report Agent</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <span className="hidden sm:inline">Powered by</span>
              <span className="font-semibold text-primary">IBM Bob</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      {scanStage === 'idle' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-16 animate-fade-in">
            {/* Animated Shield Icon */}
            <div className="relative inline-flex items-center justify-center mb-8">
              <div className="absolute inset-0 bg-primary/10 rounded-full blur-2xl animate-pulse-slow"></div>
              <div className="relative w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center shadow-glow">
                <Shield className="w-12 h-12 text-white" />
              </div>
            </div>
            
            {/* Headline */}
            <h2 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Ship Secure Code
              <br />
              <span className="gradient-text">with Confidence</span>
            </h2>
            
            {/* Subheadline */}
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              Automated security scanning for GitHub repositories. Get detailed vulnerability reports,
              actionable insights, and AI-powered fix recommendations in minutes.
            </p>
            
            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-600 mb-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>30+ Security Checks</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-500" />
                <span>2-5 Min Scans</span>
              </div>
              <div className="flex items-center gap-2">
                <Github className="w-5 h-5 text-gray-700" />
                <span>Public Repositories</span>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white rounded-xl p-8 shadow-card border border-gray-100 card-hover group">
              <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Lightning Fast</h3>
              <p className="text-gray-600 leading-relaxed">Complete security scan in under 5 minutes with real-time progress updates</p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-card border border-gray-100 card-hover group">
              <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <CheckCircle className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Actionable Insights</h3>
              <p className="text-gray-600 leading-relaxed">Clear explanations and specific fix recommendations for every finding</p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-card border border-gray-100 card-hover group">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Github className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">GitHub Integration</h3>
              <p className="text-gray-600 leading-relaxed">Works seamlessly with any public GitHub repository</p>
            </div>
          </div>

          {/* Scan Form */}
          <div className="max-w-3xl mx-auto">
            <ScanForm onSubmit={handleScan} isLoading={false} />
          </div>

          {/* How It Works */}
          <div className="mt-24">
            <h3 className="text-3xl font-bold text-center mb-4">How It Works</h3>
            <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
              Get comprehensive security insights in three simple steps
            </p>
            <div className="grid md:grid-cols-3 gap-12 relative">
              {/* Connection Lines */}
              <div className="hidden md:block absolute top-8 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-primary-300 via-primary-400 to-primary-300"></div>
              
              <div className="text-center relative">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-lg relative z-10">
                  1
                </div>
                <h4 className="text-lg font-bold mb-3">Enter Repository URL</h4>
                <p className="text-gray-600 leading-relaxed">Provide your GitHub repository URL and branch name to begin the scan</p>
              </div>
              <div className="text-center relative">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-lg relative z-10">
                  2
                </div>
                <h4 className="text-lg font-bold mb-3">Automated Scan</h4>
                <p className="text-gray-600 leading-relaxed">Our AI-powered scanner analyzes your code for 30+ vulnerability types</p>
              </div>
              <div className="text-center relative">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-lg relative z-10">
                  3
                </div>
                <h4 className="text-lg font-bold mb-3">Get Your Report</h4>
                <p className="text-gray-600 leading-relaxed">Receive detailed findings with severity ratings and fix recommendations</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Loading State */}
      {(scanStage === 'cloning' || scanStage === 'scanning' || scanStage === 'analyzing' || scanStage === 'generating') && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <LoadingState stage={scanStage} />
        </section>
      )}

      {/* Error State */}
      {scanStage === 'error' && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-white rounded-2xl shadow-card-hover border-2 border-red-200 p-12 text-center animate-fade-in">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <AlertTriangle className="w-10 h-10 text-red-600" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-3">Scan Failed</h3>
            <p className="text-lg text-red-700 mb-8 max-w-md mx-auto">{error}</p>
            <button
              onClick={handleReset}
              className="btn-primary inline-flex items-center gap-2"
            >
              <Shield className="w-5 h-5" />
              Try Again
            </button>
          </div>
        </section>
      )}

      {/* Results */}
      {scanStage === 'complete' && scanResults?.data && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <ReportDisplay 
            data={scanResults.data}
            onReset={handleReset}
          />
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gradient-to-b from-white to-gray-50 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Shield className="w-6 h-6 text-primary-600" />
              <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
                ShipSafe
              </span>
            </div>
            <p className="text-gray-600 mb-2 flex items-center justify-center gap-2">
              Built with <span className="text-red-500 animate-pulse">❤️</span> using
              <span className="font-semibold text-primary-600">IBM Bob</span>
            </p>
            <p className="text-sm text-gray-500">Security Report Agent • Hackathon 2026</p>
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-xs text-gray-400">
                Powered by advanced pattern matching and AI-driven security analysis
              </p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

// Made with Bob

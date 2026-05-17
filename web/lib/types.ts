export interface ScanRequest {
  repoUrl: string;
  branch?: string;
}

export interface Finding {
  file: string;
  line: number;
  column: number;
  category: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  snippet: string;
  matched_text: string;
}

export interface SeverityBreakdown {
  critical: number;
  high: number;
  medium: number;
  low: number;
}

export interface ScanSummary {
  directory: string;
  total_findings: number;
  security_score: number;
  risk_level: string;
  severity_breakdown: SeverityBreakdown;
}

export interface ScanResults {
  scan_summary: ScanSummary;
  findings: Finding[];
}

export interface ScanResponse {
  success: boolean;
  data?: {
    scan_summary: ScanSummary;
    findings: Finding[];
    report: string;
    repo_name: string;
    branch: string;
  };
  error?: string;
}

export type ScanStage = 'idle' | 'cloning' | 'scanning' | 'analyzing' | 'generating' | 'complete' | 'error';

// Made with Bob

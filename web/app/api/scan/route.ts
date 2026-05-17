import { NextRequest, NextResponse } from 'next/server';
import path from 'path';
import {
  isValidGitHubUrl,
  extractRepoName,
  cloneRepository,
  runScanner,
  generateReport,
  cleanup
} from '@/lib/scanner';

export const maxDuration = 300; // 5 minutes timeout

export async function POST(request: NextRequest) {
  let tempDir: string | null = null;
  
  try {
    console.log('[API] Scan request received');
    const body = await request.json();
    const { repoUrl, branch = 'main' } = body;
    console.log('[API] Request params:', { repoUrl, branch });
    
    // Validate input
    if (!repoUrl) {
      console.log('[API] Error: No repo URL provided');
      return NextResponse.json(
        { success: false, error: 'Repository URL is required' },
        { status: 400 }
      );
    }
    
    if (!isValidGitHubUrl(repoUrl)) {
      console.log('[API] Error: Invalid GitHub URL');
      return NextResponse.json(
        { success: false, error: 'Invalid GitHub URL format' },
        { status: 400 }
      );
    }
    
    // Extract repo name and set up temp directory
    const repoName = extractRepoName(repoUrl);
    tempDir = path.join(process.cwd(), '..', 'temp_repos', `${repoName}_${Date.now()}`);
    console.log('[API] Temp directory:', tempDir);
    
    // Clone repository
    console.log('[API] Cloning repository...');
    await cloneRepository(repoUrl, branch, tempDir);
    console.log('[API] Repository cloned successfully');
    
    // Run scanner
    console.log('[API] Running scanner...');
    const scanResults = await runScanner(tempDir);
    console.log('[API] Scanner completed. Findings:', scanResults.findings.length);
    
    // Generate report
    console.log('[API] Generating report...');
    const report = await generateReport(scanResults, repoUrl, branch);
    console.log('[API] Report generated successfully');
    
    // Cleanup
    console.log('[API] Cleaning up...');
    await cleanup(tempDir);
    tempDir = null;
    console.log('[API] Cleanup complete');
    
    // Return results
    const response = {
      success: true,
      data: {
        scan_summary: scanResults.scan_summary,
        findings: scanResults.findings,
        report,
        repo_name: repoName,
        branch
      }
    };
    console.log('[API] Sending success response');
    return NextResponse.json(response);
    
  } catch (error: any) {
    // Cleanup on error
    if (tempDir) {
      console.log('[API] Cleaning up after error...');
      await cleanup(tempDir);
    }
    
    console.error('[API] Scan error:', error);
    console.error('[API] Error stack:', error.stack);
    
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'An error occurred during scanning'
      },
      { status: 500 }
    );
  }
}

// Made with Bob

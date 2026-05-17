import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs/promises';
import path from 'path';
import { ScanResults } from './types';

const execAsync = promisify(exec);

export function isValidGitHubUrl(url: string): boolean {
  const githubPattern = /^https?:\/\/(www\.)?github\.com\/[\w-]+\/[\w.-]+\/?$/;
  return githubPattern.test(url);
}

export function extractRepoName(url: string): string {
  const match = url.match(/github\.com\/([\w-]+)\/([\w.-]+)/);
  if (!match) throw new Error('Invalid GitHub URL');
  return `${match[1]}_${match[2].replace(/\.git$/, '')}`;
}

export async function cloneRepository(
  url: string,
  branch: string,
  destDir: string
): Promise<void> {
  try {
    await execAsync(`git clone -b ${branch} --depth 1 "${url}" "${destDir}"`);
  } catch (error: any) {
    throw new Error(`Failed to clone repository: ${error.message}`);
  }
}

export async function runScanner(directory: string): Promise<ScanResults> {
  try {
    const scannerPath = path.join(process.cwd(), '..', 'scanners', 'pattern_scanner.py');
    const { stdout, stderr } = await execAsync(`python "${scannerPath}" "${directory}"`);
    
    if (stderr && !stderr.includes('warning')) {
      console.error('Scanner stderr:', stderr);
    }
    
    const results = JSON.parse(stdout);
    return results;
  } catch (error: any) {
    throw new Error(`Scanner execution failed: ${error.message}`);
  }
}

export async function generateReport(
  results: ScanResults,
  repoUrl: string,
  branch: string
): Promise<string> {
  try {
    const templatePath = path.join(process.cwd(), '..', 'templates', 'security_report_template.md');
    let template = await fs.readFile(templatePath, 'utf-8');
    
    const repoName = extractRepoName(repoUrl);
    const scanDate = new Date().toISOString().split('T')[0];
    const { scan_summary, findings } = results;
    
    // Replace template variables
    template = template.replace(/\{\{repo_name\}\}/g, repoName);
    template = template.replace(/\{\{branch_name\}\}/g, branch);
    template = template.replace(/\{\{scan_date\}\}/g, scanDate);
    template = template.replace(/\{\{security_score\}\}/g, scan_summary.security_score.toString());
    template = template.replace(/\{\{risk_level\}\}/g, scan_summary.risk_level);
    template = template.replace(/\{\{total_findings\}\}/g, scan_summary.total_findings.toString());
    
    // Count unique files
    const uniqueFiles = new Set(findings.map(f => f.file)).size;
    template = template.replace(/\{\{files_affected\}\}/g, uniqueFiles.toString());
    
    // Severity counts
    const { critical, high, medium, low } = scan_summary.severity_breakdown;
    template = template.replace(/\{\{critical_count\}\}/g, critical.toString());
    template = template.replace(/\{\{high_count\}\}/g, high.toString());
    template = template.replace(/\{\{medium_count\}\}/g, medium.toString());
    template = template.replace(/\{\{low_count\}\}/g, low.toString());
    
    // Executive summary
    const executiveSummary = generateExecutiveSummary(scan_summary);
    template = template.replace(/\{\{executive_summary_text\}\}/g, executiveSummary);
    
    // Findings table
    const findingsTable = generateFindingsTable(findings);
    template = template.replace(/\{\{findings_table_rows\}\}/g, findingsTable);
    
    // Detailed findings
    const detailedFindings = generateDetailedFindings(findings);
    template = template.replace(/\{\{detailed_findings_section\}\}/g, detailedFindings);
    
    // Recommendations
    const recommendations = generateRecommendations(findings, scan_summary);
    template = template.replace(/\{\{critical_recommendations\}\}/g, recommendations.critical);
    template = template.replace(/\{\{medium_recommendations\}\}/g, recommendations.medium);
    template = template.replace(/\{\{low_recommendations\}\}/g, recommendations.low);
    
    // Conclusion
    const conclusion = generateConclusion(scan_summary);
    template = template.replace(/\{\{conclusion_text\}\}/g, conclusion);
    
    return template;
  } catch (error: any) {
    throw new Error(`Report generation failed: ${error.message}`);
  }
}

function generateExecutiveSummary(summary: ScanResults['scan_summary']): string {
  const { security_score, risk_level, severity_breakdown } = summary;
  const { critical, high } = severity_breakdown;
  
  if (critical > 0) {
    return `⚠️ **Critical security issues detected.** This repository contains ${critical} critical vulnerabilities that require immediate attention. These issues pose significant security risks and should be addressed before deployment.`;
  } else if (high > 0) {
    return `⚠️ **High-priority security issues found.** This repository contains ${high} high-severity vulnerabilities that should be addressed promptly to maintain security standards.`;
  } else if (security_score >= 90) {
    return `✅ **Good security posture.** This repository follows most security best practices with only minor issues detected.`;
  } else {
    return `ℹ️ **Security improvements recommended.** This repository has several security issues that should be addressed to improve overall security.`;
  }
}

function generateFindingsTable(findings: ScanResults['findings']): string {
  if (findings.length === 0) {
    return '| - | - | - | - | No vulnerabilities detected |';
  }
  
  return findings.slice(0, 20).map(finding => {
    const severityIcon = {
      critical: '🔴',
      high: '🟠',
      medium: '🟡',
      low: '🟢'
    }[finding.severity];
    
    const fileName = finding.file.split(/[/\\]/).pop() || finding.file;
    const category = finding.category.replace(/_/g, ' ');
    
    return `| ${severityIcon} ${finding.severity} | ${category} | ${fileName} | ${finding.line} | ${finding.description} |`;
  }).join('\n');
}

function generateDetailedFindings(findings: ScanResults['findings']): string {
  const criticalAndHigh = findings.filter(f => f.severity === 'critical' || f.severity === 'high').slice(0, 10);
  
  if (criticalAndHigh.length === 0) {
    return '*No critical or high-severity findings to detail.*';
  }
  
  return criticalAndHigh.map((finding, index) => {
    const severityIcon = finding.severity === 'critical' ? '🔴' : '🟠';
    return `
### ${index + 1}. ${severityIcon} ${finding.description}

**File:** \`${finding.file}\`  
**Line:** ${finding.line}  
**Severity:** ${finding.severity.toUpperCase()}  
**Category:** ${finding.category.replace(/_/g, ' ')}

**Code Snippet:**
\`\`\`
${finding.snippet}
\`\`\`

**What:** ${getVulnerabilityExplanation(finding.category)}

**Why It Matters:** ${getImpactExplanation(finding.category)}

**How to Fix:** ${getFixSuggestion(finding.category)}

---
`;
  }).join('\n');
}

function getVulnerabilityExplanation(category: string): string {
  const explanations: Record<string, string> = {
    hardcoded_credentials: 'Sensitive credentials (API keys, passwords, tokens) are stored directly in the source code.',
    sql_injection: 'User input is concatenated directly into SQL queries without proper sanitization.',
    unsafe_eval: 'The code uses eval() or exec() to execute dynamic code, which can be exploited.',
    command_injection: 'User input is used in system commands without proper validation.',
    insecure_deserialization: 'Untrusted data is deserialized without validation, allowing code execution.',
    weak_crypto: 'Weak or broken cryptographic algorithms are used for security-sensitive operations.',
    xss_patterns: 'User input is inserted into HTML without proper escaping, allowing script injection.',
    path_traversal: 'File paths are constructed using user input without validation.',
    debug_code: 'Debug mode or sensitive logging is enabled in production code.',
  };
  return explanations[category] || 'A security vulnerability was detected in this code.';
}

function getImpactExplanation(category: string): string {
  const impacts: Record<string, string> = {
    hardcoded_credentials: 'Anyone with access to the code can use these credentials to access protected resources. If the code is public or leaked, attackers can compromise your systems.',
    sql_injection: 'Attackers can manipulate queries to access, modify, or delete database data, potentially compromising the entire database.',
    unsafe_eval: 'Attackers can execute arbitrary code on your server, leading to complete system compromise.',
    command_injection: 'Attackers can execute system commands, potentially taking control of the server.',
    insecure_deserialization: 'Attackers can execute arbitrary code by crafting malicious serialized data.',
    weak_crypto: 'Sensitive data may be compromised as these algorithms are known to be breakable.',
    xss_patterns: 'Attackers can inject malicious scripts that execute in users\' browsers, stealing data or performing actions on their behalf.',
    path_traversal: 'Attackers can access files outside the intended directory, potentially reading sensitive system files.',
    debug_code: 'Sensitive information may be exposed in logs or error messages, aiding attackers.',
  };
  return impacts[category] || 'This vulnerability could be exploited to compromise security.';
}

function getFixSuggestion(category: string): string {
  const fixes: Record<string, string> = {
    hardcoded_credentials: 'Move credentials to environment variables. Use a secrets management system. Add sensitive files to .gitignore.',
    sql_injection: 'Use parameterized queries or prepared statements. Never concatenate user input into SQL queries.',
    unsafe_eval: 'Avoid eval() and exec(). Use safer alternatives like JSON.parse() or specific parsing libraries.',
    command_injection: 'Validate and sanitize all user input. Use subprocess with argument lists instead of shell=True.',
    insecure_deserialization: 'Use safe deserialization methods. Validate data before deserializing. Use YAML safe_load() instead of load().',
    weak_crypto: 'Use strong algorithms: SHA-256 or bcrypt for passwords, AES for encryption. Use the secrets module for random values.',
    xss_patterns: 'Escape all user input before inserting into HTML. Use textContent instead of innerHTML. Implement Content Security Policy.',
    path_traversal: 'Validate file paths. Use os.path.abspath() and check if the result is within allowed directories.',
    debug_code: 'Disable debug mode in production. Remove or secure sensitive logging statements.',
  };
  return fixes[category] || 'Review and remediate this security issue following security best practices.';
}

function generateRecommendations(findings: ScanResults['findings'], summary: ScanResults['scan_summary']): {
  critical: string;
  medium: string;
  low: string;
} {
  const { critical, high, medium, low } = summary.severity_breakdown;
  
  const criticalRec = critical > 0 || high > 0
    ? `1. **Rotate all exposed credentials immediately** - Any hardcoded secrets should be considered compromised
2. **Fix SQL injection vulnerabilities** - Use parameterized queries in all database operations
3. **Remove unsafe eval/exec usage** - Replace with safer alternatives
4. **Deploy fixes to production ASAP** - These issues pose immediate security risks`
    : '*No critical or high-priority issues detected.*';
  
  const mediumRec = medium > 0
    ? `1. **Update cryptographic implementations** - Replace weak algorithms with modern alternatives
2. **Implement input validation** - Add proper sanitization for all user inputs
3. **Review XSS vulnerabilities** - Ensure all output is properly escaped
4. **Schedule fixes within 1-2 weeks** - These issues should be addressed soon`
    : '*No medium-priority issues detected.*';
  
  const lowRec = low > 0
    ? `1. **Disable debug mode in production** - Remove debug flags and verbose logging
2. **Implement security headers** - Add CSP, CORS, and other protective headers
3. **Update deprecated functions** - Replace with modern, secure alternatives
4. **Include in next sprint** - Address these as part of regular maintenance`
    : '*No low-priority issues detected.*';
  
  return { critical: criticalRec, medium: mediumRec, low: lowRec };
}

function generateConclusion(summary: ScanResults['scan_summary']): string {
  const { security_score, risk_level, severity_breakdown } = summary;
  const { critical, high } = severity_breakdown;
  
  if (critical > 0) {
    return `**This repository requires immediate security attention.** With ${critical} critical vulnerabilities detected, deployment should be blocked until these issues are resolved. The security team should be notified immediately.`;
  } else if (high > 0) {
    return `**This repository has significant security concerns.** The ${high} high-severity issues should be addressed before the next release. Schedule a security review and implement the recommended fixes.`;
  } else if (security_score >= 90) {
    return `**This repository demonstrates good security practices.** Continue following secure coding guidelines and consider implementing automated security scanning in your CI/CD pipeline.`;
  } else {
    return `**This repository would benefit from security improvements.** While no critical issues were found, addressing the identified vulnerabilities will strengthen your security posture. Consider scheduling a comprehensive security review.`;
  }
}

export async function cleanup(directory: string): Promise<void> {
  try {
    await fs.rm(directory, { recursive: true, force: true });
  } catch (error: any) {
    console.error(`Cleanup failed: ${error.message}`);
  }
}

// Made with Bob

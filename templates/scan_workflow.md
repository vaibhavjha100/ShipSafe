# Security Scan Workflow

This document describes the step-by-step workflow for scanning a GitHub repository and generating a security report.

## Workflow Overview

```
User Input → Clone Repo → Run Scanner → Analyze Results → Generate Explanations → Create Report → Cleanup
```

## Step-by-Step Process

### Step 1: Accept User Input

**Required Information:**
- GitHub repository URL (e.g., `https://github.com/owner/repo`)
- Branch name (e.g., `main`, `develop`)

**Validation:**
- Verify URL format matches GitHub pattern
- Confirm branch name is provided
- Check if repository is accessible

**Example:**
```
User: Scan https://github.com/example/vulnerable-app main
```

### Step 2: Clone Repository

**Command:**
```bash
git clone -b <branch> --depth 1 <url> temp_repos/<repo_name>
```

**Parameters:**
- `--depth 1`: Shallow clone for faster download
- `-b <branch>`: Specific branch to analyze
- `temp_repos/<repo_name>`: Local temporary directory

**Error Handling:**
- If clone fails, check repository accessibility
- Verify branch exists
- Confirm network connectivity
- For private repos, suggest authentication setup

**Example:**
```bash
git clone -b main --depth 1 https://github.com/example/vulnerable-app temp_repos/vulnerable-app
```

### Step 3: Execute Security Scanner

**Command:**
```bash
python scanners/pattern_scanner.py temp_repos/<repo_name>
```

**Output:**
- JSON format with scan results
- Includes findings and security score
- Structured by severity levels

**Capture Output:**
```bash
python scanners/pattern_scanner.py temp_repos/vulnerable-app > scan_results.json
```

**Parse Results:**
- Read JSON output
- Extract scan summary
- Extract findings list
- Validate data structure

### Step 4: Analyze Scan Results

**Group Findings:**
- Separate by severity (Critical, High, Medium, Low)
- Count issues per category
- Identify affected files
- Calculate statistics

**Prioritize Issues:**
- Focus on Critical and High severity first
- Select top 10 most important findings for detailed analysis
- Consider exploitability and impact

**Calculate Metrics:**
- Security score (0-100)
- Risk level (Low, Medium, High, Critical)
- Files affected count
- Total findings count

### Step 5: Generate Detailed Explanations

For each Critical and High-severity finding:

**Read File Context:**
```
Use read_file tool to get ±5 lines around the issue
```

**Generate Explanation:**
- **What:** Clear description of the vulnerability
- **Why:** Explanation of the security risk
- **How:** Realistic exploit scenario
- **Fix:** Specific remediation with code example

**Example Explanation Structure:**
```markdown
### Finding: Hardcoded API Key in config.py:15

**What:** An API key is stored directly in the source code.

**Why It Matters:** Anyone with repository access can see and use this key. If the code is public or leaked, attackers can access your API services.

**How to Exploit:** An attacker could search GitHub for exposed keys, clone the repository, and use the key to access your services.

**Fix:**
```python
# Before (Insecure)
API_KEY = "sk_live_abc123xyz789"

# After (Secure)
import os
API_KEY = os.environ.get('API_KEY')
if not API_KEY:
    raise ValueError("API_KEY environment variable not set")
```

**Action:** Move the API key to an environment variable and add `.env` to `.gitignore`.
```

### Step 6: Create Security Report

**Load Template:**
```
Read templates/security_report_template.md
```

**Fill Template Variables:**
- `{{repo_name}}`: Extract from URL
- `{{branch_name}}`: User-provided branch
- `{{scan_date}}`: Current timestamp
- `{{security_score}}`: From scan results
- `{{risk_level}}`: Based on score
- `{{total_findings}}`: Count of all findings
- `{{files_affected}}`: Unique file count
- `{{critical_count}}`: Critical findings count
- `{{high_count}}`: High findings count
- `{{medium_count}}`: Medium findings count
- `{{low_count}}`: Low findings count

**Generate Sections:**

1. **Executive Summary Text:**
   - Brief overview of scan results
   - Key concerns highlighted
   - Overall assessment

2. **Findings Table Rows:**
   ```markdown
   | 🔴 Critical | hardcoded_credentials | config.py | 15 | Hardcoded API key detected |
   | 🟠 High | sql_injection | database.py | 42 | SQL query with string concatenation |
   ```

3. **Detailed Findings Section:**
   - Include top 10 critical/high issues
   - Full explanations with code examples
   - Remediation guidance

4. **Recommendations:**
   - Critical: Immediate actions required
   - Medium: Short-term improvements
   - Low: Long-term best practices

5. **Conclusion:**
   - Summary of security posture
   - Urgency assessment
   - Next steps guidance

**Save Report:**
```
reports/SECURITY_REPORT_<timestamp>.md
```

**Example Filename:**
```
reports/SECURITY_REPORT_2026-05-17_14-30-45.md
```

### Step 7: Cleanup

**Remove Temporary Repository:**
```bash
Remove-Item -Recurse -Force temp_repos/<repo_name>
```

**Verify Cleanup:**
- Confirm directory removed
- Check for any remaining files
- Clear temporary data

**Present Results:**
```
Security report generated: reports/SECURITY_REPORT_2026-05-17_14-30-45.md

Security Score: 72/100 (Medium Risk)
- 2 Critical issues
- 3 High priority issues
- 5 Medium priority issues

The report includes detailed explanations and fix recommendations.
```

## Error Handling

### Clone Failures
- **Error:** Repository not found
- **Action:** Verify URL and repository accessibility
- **Message:** "Unable to clone repository. Please check the URL and ensure the repository is public."

### Scanner Failures
- **Error:** Python not installed or scanner error
- **Action:** Check Python installation and scanner script
- **Message:** "Scanner execution failed. Please ensure Python 3 is installed."

### No Findings
- **Error:** Scanner returns zero findings
- **Action:** Generate clean report
- **Message:** "No security vulnerabilities detected. The repository follows good security practices."

### Partial Results
- **Error:** Some files couldn't be scanned
- **Action:** Continue with available results
- **Message:** "Scan completed with partial results. Some files were skipped."

## Best Practices

1. **Always confirm** clone success before scanning
2. **Validate** scanner output format
3. **Prioritize** critical findings in explanations
4. **Provide context** for every finding
5. **Include code examples** in remediation
6. **Clean up** temporary files after completion
7. **Save reports** with timestamps for tracking

## Workflow Timing

- **Clone:** 10-30 seconds (depends on repo size)
- **Scan:** 30-120 seconds (depends on file count)
- **Analysis:** 30-60 seconds
- **Explanations:** 60-180 seconds (for top findings)
- **Report Generation:** 10-20 seconds
- **Total:** 2-5 minutes average

## Success Criteria

✅ Repository cloned successfully  
✅ Scanner executed without errors  
✅ Findings parsed and validated  
✅ Explanations generated for critical issues  
✅ Report created with all sections  
✅ Temporary files cleaned up  
✅ User receives clear results  
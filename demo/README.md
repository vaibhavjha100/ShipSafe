# Demo Vulnerable Application

This directory contains intentionally vulnerable code for demonstrating the ShipSafe Security Report Agent.

⚠️ **WARNING:** This code contains serious security vulnerabilities. DO NOT use in production!

## Purpose

These files are designed to trigger various security findings when scanned by the ShipSafe agent, demonstrating:
- Detection capabilities
- Explanation quality
- Remediation suggestions
- Report generation

## Files

### vulnerable_app.py
Python application with multiple security issues:
- **Critical:** Hardcoded API keys, AWS credentials, private keys
- **High:** SQL injection, unsafe eval/exec, command injection
- **Medium:** Weak cryptography, path traversal, debug mode
- **Low:** Insecure random, sensitive data logging

### config.js
JavaScript configuration file with vulnerabilities:
- **Critical:** Hardcoded credentials, API keys, database passwords
- **High:** SQL injection, XSS, eval usage, command injection
- **Medium:** Weak random, insecure cookies, path traversal
- **Low:** Debug mode enabled

## Expected Findings

When scanned, these files should produce approximately:
- **10-15 Critical** severity findings
- **8-12 High** severity findings
- **5-8 Medium** severity findings
- **3-5 Low** severity findings

**Expected Security Score:** 20-40/100 (Critical Risk)

## Demo Usage

### Option 1: Local Scan
```bash
# Copy demo files to a test directory
mkdir test_repo
cp demo/* test_repo/

# Run scanner
python scanners/pattern_scanner.py test_repo
```

### Option 2: GitHub Repository
1. Create a new GitHub repository
2. Push these demo files
3. Use ShipSafe to scan the repository
4. Review the generated security report

### Option 3: Bob Security Report Mode
1. Switch to Security Report mode in Bob
2. Provide the demo repository URL
3. Watch Bob generate the complete security report

## Key Vulnerabilities to Highlight in Demo

### 1. Hardcoded AWS Credentials (Critical)
**File:** `vulnerable_app.py:13-14`
```python
AWS_ACCESS_KEY = "AKIAIOSFODNN7EXAMPLE"
AWS_SECRET_KEY = "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
```

### 2. SQL Injection (High)
**File:** `vulnerable_app.py:33-35`
```python
def get_user_by_username(self, username):
    query = "SELECT * FROM users WHERE username = '" + username + "'"
    return self.cursor.execute(query).fetchall()
```

### 3. Unsafe Eval (High)
**File:** `vulnerable_app.py:60-63`
```python
def calculate_expression(self, expression):
    result = eval(expression)
    return result
```

### 4. Multiple API Keys (Critical)
**File:** `config.js:9-10`
```javascript
apiKey: "sk_test_EXAMPLE_KEY_NOT_REAL_1234567890",
apiSecret: "whsec_abcdefghijklmnopqrstuvwxyz123456",
```

### 5. XSS Vulnerability (High)
**File:** `config.js:48-50`
```javascript
function displayUserComment(comment) {
    document.getElementById('comments').innerHTML = comment;
}
```

## Demo Script

### Introduction (30 seconds)
"ShipSafe helps developers identify security risks in any GitHub repository. Let me show you how it works."

### Setup (1 minute)
1. Open Bob in Security Report mode
2. Show the clean interface
3. Explain the workflow

### Execution (2 minutes)
1. Provide demo repository URL
2. Watch Bob clone and scan
3. Show real-time progress
4. Display scan completion

### Results (2 minutes)
1. Open generated security report
2. Highlight security score (20-40/100)
3. Show findings breakdown
4. Focus on critical finding (AWS credentials)
5. Read Bob's explanation
6. Show suggested fix
7. Demonstrate actionable guidance

### Conclusion (30 seconds)
"From repository to report in under 5 minutes, with clear explanations and specific fixes."

## Expected Report Sections

The generated report should include:

1. **Executive Summary**
   - Security Score: ~30/100
   - Risk Level: Critical Risk
   - Total Findings: 25-35
   - Files Affected: 2

2. **Findings Table**
   - Sorted by severity
   - File and line references
   - Brief descriptions

3. **Detailed Analysis**
   - Top 10 critical/high issues
   - Plain-English explanations
   - Exploit scenarios
   - Code fix examples

4. **Recommendations**
   - Immediate: Rotate all credentials
   - Short-term: Fix SQL injection
   - Long-term: Implement security scanning

## Testing Checklist

Before demo:
- [ ] Scanner detects all critical issues
- [ ] Report generates successfully
- [ ] Explanations are clear and accurate
- [ ] Fix suggestions include code examples
- [ ] Security score calculation is correct
- [ ] All sections are populated
- [ ] Formatting is professional

## Cleanup

After demo:
```bash
# Remove test repository
rm -rf test_repo

# Clear temporary files
rm -rf temp_repos/*

# Archive demo report
mv reports/SECURITY_REPORT_*.md demo/sample_report.md
```

## Notes

- These vulnerabilities are intentionally obvious for demo purposes
- Real-world code may have more subtle issues
- The scanner focuses on high-confidence patterns
- Manual verification is always recommended
- This is a demonstration tool, not a comprehensive security audit

## Questions to Prepare For

**Q: How accurate is the scanner?**
A: It focuses on high-confidence patterns. False positives are possible and should be manually verified.

**Q: What languages are supported?**
A: Currently Python, JavaScript, TypeScript, and several others. Extensible to more languages.

**Q: Can it scan private repositories?**
A: Yes, with proper authentication setup.

**Q: How does it compare to enterprise tools?**
A: ShipSafe is designed for quick, actionable insights. Enterprise tools offer more comprehensive analysis.

**Q: Can it integrate with CI/CD?**
A: Yes, that's on the roadmap. The scanner can be run as a command-line tool.
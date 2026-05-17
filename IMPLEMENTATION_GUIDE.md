# Web Security Report Agent - Implementation Guide

## 1. Project Summary

**ShipSafe Security Report Agent** is a Bob-powered security analyzer that transforms GitHub repositories into actionable security assessments. Users provide a repo URL and branch, and Bob scans for vulnerabilities, explains risks in plain language, suggests fixes, and generates a professional security report. This is not a toy scanner—it's a practical developer tool that bridges the gap between detection and remediation.

**Core Value Proposition:** Turn any GitHub repo into a readable security assessment in minutes, not hours.

---

## 2. Why This Works as a Bob Project

This project leverages Bob's unique strengths:

- **Context Understanding:** Bob can analyze entire codebases and understand relationships between files
- **Natural Language Generation:** Bob converts technical findings into clear explanations
- **Custom Modes:** Bob supports specialized workflows with mode-specific instructions
- **Tool Integration:** Bob can execute commands, read files, search patterns, and generate reports
- **Iterative Workflow:** Bob excels at multi-step processes (clone → scan → analyze → report)

**Key Differentiator:** Unlike traditional scanners that dump raw findings, Bob provides context-aware explanations and actionable remediation guidance tailored to the specific codebase.

---

## 3. Implementation Plan

### Phase 1: Project Setup (2 hours)

**Objective:** Create the foundational structure

- [ ] Initialize project directory structure
- [ ] Create `.bob/` directory for Bob configuration
- [ ] Set up `.gitignore` for temporary scan files
- [ ] Create `README.md` with project overview
- [ ] Define project dependencies (minimal: Node.js/Python for scanning)

**Deliverables:**
```
ShipSafe/
├── .bob/
│   ├── modes/
│   └── rules-security-report/
├── scanners/
├── templates/
├── reports/
└── README.md
```

### Phase 2: Create Bob Custom Mode (3 hours)

**Objective:** Define the security-report mode

**Mode Configuration:**
```yaml
name: "🔒 Security Report"
slug: "security-report"
role: "Security Auditor"
description: "Scan repositories for vulnerabilities and generate security reports"
```

**Mode Instructions (`.bob/rules-security-report/instructions.md`):**

```markdown
# Security Report Mode Instructions

## Role
You are a security auditor specializing in code vulnerability analysis. Your goal is to identify security risks, explain them clearly to developers, and provide actionable remediation guidance.

## Workflow
1. Accept GitHub repo URL and branch name
2. Clone repository to temporary directory
3. Execute security scans using available tools
4. Analyze findings and prioritize by severity
5. Generate explanations for top issues
6. Suggest secure fixes
7. Create final security report

## Vulnerability Focus
- Hardcoded credentials (API keys, passwords, tokens)
- SQL injection patterns
- Unsafe eval/exec usage
- Secrets in config files (.env, config.json)
- Insecure string concatenation in queries
- Path traversal vulnerabilities
- XSS patterns in web applications

## Explanation Style
- Use plain English, not security jargon
- Explain WHY the issue matters
- Describe realistic exploit scenarios
- Provide specific, actionable fixes
- Reference exact file and line numbers

## Report Format
Generate reports in Markdown with:
- Executive summary with security score
- Findings table sorted by severity
- Detailed explanations for critical/high issues
- Remediation recommendations
- Next steps section

## Severity Levels
- **Critical:** Immediate security risk (hardcoded credentials, SQL injection)
- **High:** Significant vulnerability (unsafe eval, exposed secrets)
- **Medium:** Potential security issue (weak validation, missing sanitization)
- **Low:** Best practice violation (missing security headers, weak crypto)

## Scoring Algorithm
Security Score = 100 - (Critical × 20 + High × 10 + Medium × 5 + Low × 2)
Minimum score: 0, Maximum score: 100

## Tool Usage
- Use `execute_command` to clone repos and run scanners
- Use `search_files` to find vulnerability patterns
- Use `read_file` to analyze suspicious code
- Use `write_to_file` to generate reports
```

**File Restrictions (`.bob/modes/security-report.json`):**
```json
{
  "name": "🔒 Security Report",
  "slug": "security-report",
  "roleDefinition": "You are a security auditor that scans repositories for vulnerabilities and generates comprehensive security reports.",
  "whenToUse": "Use this mode when analyzing code for security vulnerabilities, generating security reports, or reviewing repositories for common security issues.",
  "allowedFilePatterns": [
    "\\.md$",
    "\\.txt$",
    "\\.json$",
    "SECURITY_REPORT\\.md$",
    "reports/.*"
  ],
  "customInstructions": "Follow the security scanning workflow: clone → scan → analyze → explain → report. Always provide file and line references for findings."
}
```

### Phase 3: Build Scanner Components (6 hours)

**Objective:** Create lightweight security scanners

**Option A: Regex-Based Scanner (Fastest)**

Create `scanners/pattern_scanner.py`:
```python
import re
import os
import json

PATTERNS = {
    "hardcoded_credentials": [
        (r'password\s*=\s*["\'][^"\']+["\']', "critical"),
        (r'api[_-]?key\s*=\s*["\'][^"\']+["\']', "critical"),
        (r'secret\s*=\s*["\'][^"\']+["\']', "critical"),
        (r'token\s*=\s*["\'][^"\']+["\']', "critical"),
    ],
    "sql_injection": [
        (r'execute\s*\(\s*["\'].*\+.*["\']', "high"),
        (r'query\s*\(\s*["\'].*\+.*["\']', "high"),
        (r'SELECT.*\+.*FROM', "high"),
    ],
    "unsafe_eval": [
        (r'\beval\s*\(', "high"),
        (r'\bexec\s*\(', "high"),
    ],
}

def scan_file(filepath):
    findings = []
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            lines = f.readlines()
            for line_num, line in enumerate(lines, 1):
                for category, patterns in PATTERNS.items():
                    for pattern, severity in patterns:
                        if re.search(pattern, line, re.IGNORECASE):
                            findings.append({
                                "file": filepath,
                                "line": line_num,
                                "category": category,
                                "severity": severity,
                                "snippet": line.strip()
                            })
    except:
        pass
    return findings

def scan_directory(directory):
    all_findings = []
    for root, dirs, files in os.walk(directory):
        # Skip common non-code directories
        dirs[:] = [d for d in dirs if d not in ['.git', 'node_modules', 'venv', '__pycache__']]
        for file in files:
            if file.endswith(('.py', '.js', '.ts', '.java', '.php', '.rb', '.go')):
                filepath = os.path.join(root, file)
                all_findings.extend(scan_file(filepath))
    return all_findings

if __name__ == "__main__":
    import sys
    directory = sys.argv[1] if len(sys.argv) > 1 else "."
    findings = scan_directory(directory)
    print(json.dumps(findings, indent=2))
```

**Option B: Use Existing Tools (More Comprehensive)**

Integrate tools like:
- **Semgrep** (free, fast, accurate)
- **Bandit** (Python security)
- **ESLint security plugins** (JavaScript)
- **TruffleHog** (secrets detection)

Create `scanners/run_semgrep.sh`:
```bash
#!/bin/bash
REPO_PATH=$1
OUTPUT_FILE=$2

semgrep --config=auto \
  --json \
  --output="$OUTPUT_FILE" \
  "$REPO_PATH"
```

### Phase 4: Implement Scan Workflow (4 hours)

**Objective:** Create the end-to-end scanning process

Create `templates/scan_workflow.md`:
```markdown
# Security Scan Workflow

## Step 1: Repository Setup
1. Accept GitHub URL and branch name from user
2. Validate URL format
3. Clone repository: `git clone -b <branch> <url> temp_repos/<repo_name>`

## Step 2: Execute Scans
1. Run pattern scanner: `python scanners/pattern_scanner.py temp_repos/<repo_name>`
2. Parse JSON output
3. Deduplicate findings

## Step 3: Analyze Results
1. Group findings by severity
2. Count issues per category
3. Calculate security score
4. Identify top 10 critical issues

## Step 4: Generate Explanations
For each critical/high finding:
1. Read the file context (±5 lines)
2. Generate plain-English explanation
3. Describe exploit scenario
4. Suggest specific fix

## Step 5: Create Report
1. Use report template
2. Fill in findings data
3. Add explanations and fixes
4. Save as `reports/SECURITY_REPORT_<timestamp>.md`

## Step 6: Cleanup
1. Remove temporary repository
2. Present report to user
```

### Phase 5: Report Template (2 hours)

**Objective:** Create professional report structure

Create `templates/security_report_template.md`:
```markdown
# 🔒 Security Report

**Repository:** {{repo_name}}  
**Branch:** {{branch_name}}  
**Scan Date:** {{scan_date}}  
**Security Score:** {{security_score}}/100  
**Risk Level:** {{risk_level}}

---

## Executive Summary

This repository was scanned for common security vulnerabilities. The analysis identified **{{total_findings}}** potential security issues across **{{files_affected}}** files.

**Findings Breakdown:**
- 🔴 Critical: {{critical_count}}
- 🟠 High: {{high_count}}
- 🟡 Medium: {{medium_count}}
- 🟢 Low: {{low_count}}

---

## Findings Summary

| Severity | Type | File | Line | Description |
|----------|------|------|------|-------------|
{{findings_table}}

---

## Detailed Analysis

{{detailed_findings}}

---

## Recommendations

### Immediate Actions (Critical/High)
{{critical_recommendations}}

### Short-term Improvements (Medium)
{{medium_recommendations}}

### Long-term Best Practices (Low)
{{low_recommendations}}

---

## Next Steps

1. **Address Critical Issues:** Fix hardcoded credentials and SQL injection vulnerabilities immediately
2. **Review High-Priority Items:** Evaluate and remediate high-severity findings within 48 hours
3. **Implement Security Checks:** Add pre-commit hooks or CI/CD security scanning
4. **Security Training:** Review secure coding practices with the development team

---

## Conclusion

{{conclusion}}

---

*Report generated by ShipSafe Security Report Agent powered by IBM Bob*
```

### Phase 6: Integration & Testing (4 hours)

**Objective:** Connect all components and test workflow

**Test Repositories:**
1. Create a test repo with intentional vulnerabilities
2. Test with popular open-source projects
3. Validate report accuracy

**Integration Checklist:**
- [ ] Bob can clone repositories
- [ ] Scanners execute successfully
- [ ] Findings are parsed correctly
- [ ] Explanations are generated
- [ ] Reports are formatted properly
- [ ] Cleanup removes temp files

### Phase 7: Demo Preparation (3 hours)

**Objective:** Create compelling demonstration

**Demo Script:**
1. **Introduction (30 seconds)**
   - "ShipSafe helps developers identify security risks in any GitHub repository"

2. **Setup (1 minute)**
   - Open Bob in VS Code
   - Switch to Security Report mode
   - Show the clean interface

3. **Execution (2 minutes)**
   - Paste GitHub URL: `https://github.com/example/vulnerable-app`
   - Enter branch: `main`
   - Watch Bob clone and scan
   - Show real-time progress

4. **Results (2 minutes)**
   - Open generated report
   - Highlight critical finding (hardcoded API key)
   - Show Bob's explanation
   - Display suggested fix
   - Show security score

5. **Value Proposition (30 seconds)**
   - "From repo to report in under 5 minutes"
   - "Clear explanations, not just error codes"
   - "Actionable fixes, not just problems"

**Demo Repository:**
Create `demo-vulnerable-app` with:
- Hardcoded AWS credentials
- SQL injection vulnerability
- Unsafe eval usage
- Secrets in .env file

---

## 4. Bob Mode Design

### Mode Definition

**Name:** 🔒 Security Report  
**Slug:** `security-report`  
**Role:** Security Auditor and Vulnerability Analyst

### When to Use This Mode

- Analyzing GitHub repositories for security vulnerabilities
- Generating security assessment reports
- Reviewing code for common security issues
- Providing remediation guidance for security findings

### Custom Instructions Summary

**Tone:** Professional, clear, educational  
**Focus:** Practical security issues with real-world impact  
**Output:** Structured reports with explanations and fixes  
**Approach:** Systematic scanning followed by contextual analysis

**Key Behaviors:**
1. Always provide file and line references
2. Explain vulnerabilities in plain language
3. Suggest specific, actionable fixes
4. Prioritize by severity and exploitability
5. Generate comprehensive but readable reports

---

## 5. Report Format

### Section Breakdown

**1. Header (Metadata)**
- Repository name and URL
- Branch analyzed
- Scan timestamp
- Security score (0-100)
- Overall risk level

**2. Executive Summary**
- Total findings count
- Breakdown by severity
- Files affected
- Quick risk assessment

**3. Findings Table**
- Sortable by severity
- File path and line number
- Issue type and description
- Quick reference for developers

**4. Detailed Analysis**
For each critical/high finding:
- **What:** Clear description of the vulnerability
- **Why:** Explanation of the security risk
- **How:** Potential exploit scenario
- **Fix:** Specific remediation code/approach

**5. Recommendations**
- Prioritized action items
- Quick wins vs. long-term improvements
- Security best practices

**6. Next Steps**
- Immediate actions required
- Timeline suggestions
- Additional resources

---

## 6. Demo Plan

### Ideal Demo Flow (5 minutes)

**Minute 1: Problem Statement**
- "Developers ship code with hidden security issues"
- "Existing tools are hard to understand"
- "ShipSafe bridges detection and action"

**Minute 2: Setup**
- Open Bob in Security Report mode
- Show clean, simple interface
- Enter demo repository URL

**Minute 3: Execution**
- Bob clones repository
- Runs security scans
- Shows progress updates
- Completes analysis

**Minute 4: Results**
- Open generated report
- Walk through security score
- Highlight critical finding
- Show Bob's explanation
- Display suggested fix

**Minute 5: Value & Next Steps**
- Emphasize speed (5 minutes vs. hours)
- Highlight clarity (plain English)
- Show actionability (specific fixes)
- Mention extensibility (add more scanners)

### Demo Tips

- Use a repository with 3-5 clear vulnerabilities
- Pre-test the demo flow multiple times
- Have backup screenshots if live demo fails
- Prepare answers for common questions:
  - "What languages are supported?" → Start with Python/JS, extensible
  - "How accurate is it?" → Focuses on high-confidence patterns
  - "Can it integrate with CI/CD?" → Yes, future roadmap item

---

## 7. Success Criteria

### Must-Have (MVP)

✅ Accept GitHub URL and branch name  
✅ Clone repository successfully  
✅ Detect at least 3 vulnerability types  
✅ Generate security score (0-100)  
✅ Produce formatted Markdown report  
✅ Include file and line references  
✅ Provide plain-English explanations  
✅ Suggest at least one fix per finding  

### Nice-to-Have (Post-MVP)

⭐ Support multiple programming languages  
⭐ Integrate with popular security tools (Semgrep, Bandit)  
⭐ Generate HTML reports with charts  
⭐ Compare security scores across branches  
⭐ Export findings to JSON/CSV  
⭐ CI/CD integration examples  

### Demo Success Metrics

- Complete scan in under 5 minutes
- Identify real vulnerabilities in demo repo
- Generate readable, professional report
- Audience understands value proposition
- Questions focus on "how to use" not "what is it"

---

## 8. Final Recommendation

### Keep It Simple

**Do:**
- Focus on 3-5 high-impact vulnerability types
- Use regex patterns for MVP (fast, reliable)
- Generate Markdown reports (easy to read/share)
- Provide specific code examples in fixes
- Test with real repositories

**Don't:**
- Try to compete with enterprise security platforms
- Over-engineer the scanning logic
- Create complex UIs or dashboards
- Promise 100% accuracy
- Scan for every possible vulnerability

### Keep It Strong

**Differentiation:**
- Bob's contextual understanding
- Plain-language explanations
- Actionable remediation guidance
- Fast, repeatable workflow
- Developer-friendly output

**Positioning:**
"ShipSafe is the fastest way to turn a GitHub repository into an actionable security assessment. It's not trying to replace enterprise security tools—it's giving developers immediate, understandable security insights they can act on today."

### 48-Hour Build Plan

**Day 1 (24 hours):**
- Hours 0-4: Project setup, Bob mode creation
- Hours 4-10: Build pattern scanner
- Hours 10-16: Implement scan workflow
- Hours 16-20: Create report template
- Hours 20-24: Integration and basic testing

**Day 2 (24 hours):**
- Hours 0-6: Testing with real repositories
- Hours 6-12: Refinement and bug fixes
- Hours 12-18: Demo preparation and practice
- Hours 18-22: Documentation and polish
- Hours 22-24: Final testing and backup plan

### Risk Mitigation

**Risk:** Scanner produces too many false positives  
**Mitigation:** Start with high-confidence patterns only

**Risk:** Bob explanations are too generic  
**Mitigation:** Provide detailed context in prompts, include code snippets

**Risk:** Demo repository doesn't have vulnerabilities  
**Mitigation:** Create custom demo repo with known issues

**Risk:** Live demo fails  
**Mitigation:** Record backup video, have screenshots ready

---

## Quick Start Commands

```bash
# Initialize project
mkdir ShipSafe && cd ShipSafe
mkdir -p .bob/modes .bob/rules-security-report scanners templates reports

# Create Bob mode
# (Create files as specified in Phase 2)

# Test scanner
python scanners/pattern_scanner.py /path/to/test/repo

# Run full workflow in Bob
# Switch to security-report mode
# Provide: https://github.com/user/repo main
```

---

**Project Status:** Ready for implementation  
**Estimated Build Time:** 48 hours  
**Complexity:** Medium  
**Impact:** High  
**Demo-ability:** Excellent
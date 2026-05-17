# ShipSafe Security Report Agent - Demo Script

## Pre-Demo Checklist

- [ ] Python 3 installed and accessible
- [ ] Scanner tested and working (`python scanners/pattern_scanner.py demo`)
- [ ] Bob custom mode loaded (security-report mode available)
- [ ] Demo repository prepared (demo/ directory with vulnerable files)
- [ ] Backup screenshots ready (in case of technical issues)
- [ ] Timer ready (aim for 5-minute demo)

## Demo Flow (5 Minutes Total)

### 1. Introduction (30 seconds)

**Script:**
"Hi everyone! I'm excited to show you ShipSafe, a security report agent built with IBM Bob. ShipSafe helps developers identify security vulnerabilities in any GitHub repository and provides clear, actionable guidance on how to fix them.

The problem we're solving: developers often ship code with hidden security issues like hardcoded credentials or SQL injection vulnerabilities. Existing tools can detect these, but they produce raw output that's hard to understand quickly. ShipSafe bridges that gap by using Bob to explain findings in plain English and suggest specific fixes."

**Visual:**
- Show ShipSafe README on screen
- Highlight key features

### 2. The Problem (30 seconds)

**Script:**
"Let me show you a typical vulnerable application. Here we have a Python app with several security issues."

**Actions:**
1. Open `demo/vulnerable_app.py`
2. Scroll to line 13-16 (hardcoded credentials)
3. Point out: "See these hardcoded API keys and AWS credentials? This is a critical security risk."
4. Scroll to line 33 (SQL injection)
5. Point out: "And here's a SQL injection vulnerability using string concatenation."

**Visual:**
- Highlight the vulnerable code sections
- Emphasize how easy it is to miss these issues

### 3. The Solution - Setup (45 seconds)

**Script:**
"Now let's see how ShipSafe helps us identify and fix these issues. I'm going to switch to Bob's Security Report mode, which is specifically designed for security analysis."

**Actions:**
1. Open VS Code with Bob
2. Switch to Security Report mode (show mode selector)
3. Explain: "This custom mode has specialized instructions for security scanning, explaining vulnerabilities, and generating reports."

**Visual:**
- Show Bob interface
- Highlight Security Report mode icon (🔒)
- Show mode description

### 4. Running the Scan (90 seconds)

**Script:**
"I'll now ask Bob to scan our demo repository. In a real scenario, you'd provide a GitHub URL and branch name. For this demo, I'll scan the local demo directory."

**Actions:**
1. Type in Bob: "Scan the demo directory for security vulnerabilities and generate a report"
2. Watch Bob execute the workflow:
   - Running the scanner
   - Parsing results
   - Analyzing findings
3. Show real-time progress

**Script (while scanning):**
"Bob is now:
- Running our pattern scanner across all files
- Identifying vulnerability patterns
- Calculating a security score
- Prioritizing findings by severity

This typically takes 2-5 minutes for a full repository."

**Visual:**
- Show Bob's thought process
- Display scanner output
- Show progress updates

### 5. The Results (90 seconds)

**Script:**
"Great! The scan is complete. Let's look at the security report Bob generated."

**Actions:**
1. Open the generated report: `reports/SECURITY_REPORT_[timestamp].md`
2. Walk through key sections:

**Section 1 - Executive Summary:**
"The security score is 0 out of 100 - Critical Risk. We found 18 security issues: 5 critical, 7 high, 5 medium, and 1 low severity."

**Section 2 - Findings Table:**
"Here's a quick reference table showing all findings sorted by severity, with file and line numbers."

**Section 3 - Detailed Analysis:**
"Now here's where ShipSafe really shines. Let's look at this critical finding - hardcoded AWS credentials."

Read Bob's explanation:
- **What:** "AWS access keys are stored directly in source code"
- **Why:** "Anyone with repository access can use these credentials to access your AWS resources"
- **How to Exploit:** "An attacker could search GitHub for exposed keys and gain unauthorized access"
- **Fix:** Show the code example with environment variables

**Section 4 - Recommendations:**
"Bob provides prioritized recommendations:
- Immediate: Rotate all exposed credentials
- Short-term: Fix SQL injection vulnerabilities
- Long-term: Implement automated security scanning"

**Visual:**
- Scroll through report smoothly
- Highlight key sections
- Show code examples in fixes
- Emphasize clarity of explanations

### 6. Value Proposition (30 seconds)

**Script:**
"So what did we just see?

✅ **Speed:** From repository to report in under 5 minutes
✅ **Clarity:** Plain English explanations, not just error codes
✅ **Actionable:** Specific fixes with code examples
✅ **Comprehensive:** Security score, prioritized findings, and next steps

This isn't just a scanner - it's a security assistant that helps developers understand and fix issues immediately."

**Visual:**
- Show summary slide with checkmarks
- Display before/after comparison

### 7. Q&A Preparation (30 seconds)

**Script:**
"ShipSafe is built as a Bob custom mode, which means it's:
- Easy to extend with new vulnerability patterns
- Integrable with CI/CD pipelines
- Customizable for different security standards
- Deployable on free tiers

We built this in 48 hours for the IBM Bob Hackathon, and we're excited about the potential to help developers ship more secure code."

## Common Questions & Answers

### Q: How accurate is the scanner?
**A:** "The scanner focuses on high-confidence patterns for common vulnerabilities. It's designed for quick, actionable insights rather than comprehensive audits. We recommend manual verification of findings, especially for critical issues."

### Q: What programming languages are supported?
**A:** "Currently Python, JavaScript, TypeScript, Java, PHP, Ruby, Go, and several others. The pattern-based approach makes it easy to add support for new languages."

### Q: Can it scan private repositories?
**A:** "Yes, with proper authentication. The scanner works with any repository you have access to."

### Q: How does it compare to enterprise security tools?
**A:** "ShipSafe is designed for speed and clarity, not to replace comprehensive security platforms. Think of it as a first-line defense that gives developers immediate, understandable feedback. For production environments, we recommend combining ShipSafe with enterprise tools."

### Q: Can it integrate with CI/CD?
**A:** "Absolutely! The scanner is a standalone Python script that can be run in any CI/CD pipeline. We're working on GitHub Actions integration and pre-commit hooks."

### Q: What about false positives?
**A:** "Pattern-based detection can produce false positives. That's why Bob's explanations are crucial - they help developers quickly determine if a finding is a real issue or a false alarm."

### Q: Is it open source?
**A:** "This is a hackathon project. We're considering open-sourcing it after the event."

## Backup Plan (If Live Demo Fails)

### Option 1: Pre-recorded Video
- Have a 3-minute video showing the complete workflow
- Walk through the video explaining each step
- Show the final report live

### Option 2: Screenshots
- Prepare 8-10 key screenshots:
  1. Vulnerable code
  2. Bob interface
  3. Scanner running
  4. Scan results (JSON)
  5. Report header
  6. Findings table
  7. Detailed explanation
  8. Fix recommendation
- Walk through screenshots with narration

### Option 3: Static Report
- Have a pre-generated report ready
- Walk through the report sections
- Explain how it was generated
- Show the scanner code

## Post-Demo Actions

1. **Share Resources:**
   - GitHub repository link
   - Documentation
   - Sample reports
   - Installation instructions

2. **Collect Feedback:**
   - What features would be most valuable?
   - What languages should we prioritize?
   - What integrations are needed?

3. **Follow-up:**
   - Provide contact information
   - Offer to help with setup
   - Share roadmap

## Technical Setup

### Required Software
```bash
# Python 3.7+
python --version

# Git
git --version

# VS Code with Bob extension
code --version
```

### Pre-Demo Test
```bash
# Test scanner
python scanners/pattern_scanner.py demo

# Verify output
# Should show 18 findings, score 0/100

# Test Bob mode
# Switch to security-report mode
# Verify mode loads correctly
```

### Troubleshooting

**Issue:** Scanner fails to run
**Fix:** Check Python installation, verify file paths

**Issue:** Bob mode not available
**Fix:** Reload VS Code, check .bob/modes/ directory

**Issue:** Report not generating
**Fix:** Check templates/ directory, verify write permissions

**Issue:** Demo files missing
**Fix:** Verify demo/ directory exists with vulnerable_app.py and config.js

## Success Metrics

Demo is successful if:
- [ ] Completes in under 6 minutes
- [ ] Scanner runs without errors
- [ ] Report generates successfully
- [ ] Audience understands the value proposition
- [ ] Questions focus on "how to use" not "what is it"
- [ ] At least 3 people express interest in trying it

## Key Messages to Emphasize

1. **Speed:** "Repository to report in under 5 minutes"
2. **Clarity:** "Plain English, not security jargon"
3. **Actionable:** "Specific fixes, not just problems"
4. **Bob-Powered:** "Leverages Bob's context understanding"
5. **Practical:** "Built for developers, by developers"

## Closing Statement

"ShipSafe demonstrates how IBM Bob can be extended to create specialized developer tools. By combining pattern-based scanning with Bob's natural language capabilities, we've created something that's both powerful and accessible. We believe this approach can help teams ship more secure code, faster.

Thank you for your time, and we're happy to answer any questions!"

---

**Demo Duration:** 5 minutes  
**Preparation Time:** 15 minutes  
**Confidence Level:** High (tested workflow)  
**Backup Plans:** 3 (video, screenshots, static report)
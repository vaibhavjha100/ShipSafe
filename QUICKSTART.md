# ShipSafe Quick Start Guide

Get started with ShipSafe Security Report Agent in 5 minutes.

## Prerequisites

- Python 3.7 or higher
- Git
- VS Code with IBM Bob extension

## Installation

### 1. Clone or Download ShipSafe

```bash
git clone <your-repo-url>
cd ShipSafe
```

### 2. Verify Python Installation

```bash
python --version
# Should show Python 3.7+
```

### 3. Test the Scanner

```bash
python scanners/pattern_scanner.py demo
```

You should see JSON output with security findings.

## Using ShipSafe

### Method 1: With Bob (Recommended)

1. **Open ShipSafe in VS Code**
   ```bash
   code .
   ```

2. **Switch to Security Report Mode**
   - Open Bob command palette
   - Select "🔒 Security Report" mode
   - Or use the mode switcher in Bob interface

3. **Scan a Repository**
   
   **Option A: Local Directory**
   ```
   Scan the demo directory for security vulnerabilities
   ```
   
   **Option B: GitHub Repository**
   ```
   Scan https://github.com/username/repo main
   ```

4. **Review the Report**
   - Bob will generate a report in `reports/`
   - Open the report to see findings and recommendations

### Method 2: Command Line (Standalone)

1. **Scan a Directory**
   ```bash
   python scanners/pattern_scanner.py /path/to/code
   ```

2. **Save Results**
   ```bash
   python scanners/pattern_scanner.py /path/to/code > results.json
   ```

3. **View Results**
   ```bash
   cat results.json
   ```

## Understanding the Output

### Security Score
- **90-100:** Low Risk (Excellent)
- **70-89:** Medium Risk (Good)
- **50-69:** High Risk (Fair)
- **0-49:** Critical Risk (Poor)

### Severity Levels
- 🔴 **Critical:** Immediate security risk (hardcoded credentials, SQL injection)
- 🟠 **High:** Significant vulnerability (unsafe eval, exposed secrets)
- 🟡 **Medium:** Potential security issue (weak validation, missing sanitization)
- 🟢 **Low:** Best practice violation (missing headers, weak crypto)

## Example Workflow

### Scanning a GitHub Repository

```bash
# 1. Clone the repository
git clone -b main https://github.com/example/my-app temp_repos/my-app

# 2. Run the scanner
python scanners/pattern_scanner.py temp_repos/my-app > scan_results.json

# 3. View results
cat scan_results.json

# 4. Cleanup
rm -rf temp_repos/my-app
```

### Using Bob for Full Report

1. Open Bob in Security Report mode
2. Provide repository details:
   ```
   Scan https://github.com/example/my-app main
   ```
3. Bob will:
   - Clone the repository
   - Run security scans
   - Analyze findings
   - Generate explanations
   - Create a detailed report
4. Review the report in `reports/SECURITY_REPORT_[timestamp].md`

## Testing with Demo Files

The `demo/` directory contains intentionally vulnerable code for testing:

```bash
# Scan demo files
python scanners/pattern_scanner.py demo

# Expected results:
# - 18 total findings
# - 5 critical issues
# - 7 high priority issues
# - Security score: 0/100 (Critical Risk)
```

## Common Issues

### Python Not Found
```bash
# Windows
py --version

# Mac/Linux
python3 --version
```

### Scanner Fails
```bash
# Check file exists
ls scanners/pattern_scanner.py

# Check Python path
which python
```

### No Findings
- Verify the directory contains code files
- Check file extensions are supported
- Ensure files are not in skipped directories (node_modules, .git, etc.)

## Next Steps

1. **Read the Documentation**
   - [`IMPLEMENTATION_GUIDE.md`](IMPLEMENTATION_GUIDE.md) - Complete implementation details
   - [`DEMO_SCRIPT.md`](DEMO_SCRIPT.md) - Demo presentation guide
   - [`demo/README.md`](demo/README.md) - Demo files documentation

2. **Customize the Scanner**
   - Edit `scanners/pattern_scanner.py` to add new patterns
   - Modify severity levels
   - Add support for new file types

3. **Customize the Report**
   - Edit `templates/security_report_template.md`
   - Adjust scoring algorithm
   - Add custom sections

4. **Integrate with CI/CD**
   - Add scanner to GitHub Actions
   - Create pre-commit hooks
   - Set up automated reporting

## Support

For questions or issues:
1. Check the documentation in this repository
2. Review the demo files and examples
3. Test with the provided demo directory

## Quick Reference

### File Structure
```
ShipSafe/
├── .bob/                      # Bob configuration
│   ├── modes/                 # Custom mode definitions
│   └── rules-security-report/ # Mode instructions
├── scanners/                  # Security scanners
│   ├── pattern_scanner.py     # Main scanner
│   └── README.md              # Scanner documentation
├── templates/                 # Report templates
│   ├── security_report_template.md
│   └── scan_workflow.md
├── reports/                   # Generated reports
├── demo/                      # Demo vulnerable code
└── temp_repos/                # Temporary clones
```

### Key Commands

```bash
# Test scanner
python scanners/pattern_scanner.py demo

# Scan directory
python scanners/pattern_scanner.py /path/to/code

# Save results
python scanners/pattern_scanner.py /path/to/code > results.json

# View help
python scanners/pattern_scanner.py --help
```

### Bob Commands

```
# Switch mode
Switch to Security Report mode

# Scan local
Scan the demo directory

# Scan GitHub
Scan https://github.com/user/repo main

# View report
Open the latest security report
```

## Tips for Best Results

1. **Start with Demo Files**
   - Test with `demo/` directory first
   - Verify scanner works correctly
   - Review sample findings

2. **Scan Small Repositories First**
   - Start with smaller codebases
   - Verify accuracy of findings
   - Understand the output format

3. **Review Findings Manually**
   - Not all findings are true vulnerabilities
   - Context matters for security issues
   - Use Bob's explanations to understand risks

4. **Prioritize Critical Issues**
   - Focus on critical and high severity first
   - Address hardcoded credentials immediately
   - Fix SQL injection vulnerabilities quickly

5. **Use Reports for Team Discussion**
   - Share reports with team members
   - Discuss findings and priorities
   - Plan remediation together

---

**Ready to start?** Run `python scanners/pattern_scanner.py demo` to test the scanner!
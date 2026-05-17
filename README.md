# 🔒 ShipSafe Security Report Agent

**Transform any GitHub repository into an actionable security assessment in minutes.**

ShipSafe is an IBM Bob-powered security analyzer that scans GitHub repositories for vulnerabilities, explains risks in plain language, suggests fixes, and generates professional security reports.

## 🎯 What It Does

- **Accepts** GitHub repository URL and branch name
- **Scans** for common security vulnerabilities
- **Explains** findings in plain English (not security jargon)
- **Suggests** specific, actionable fixes
- **Generates** professional security reports with scores

## 🚀 Quick Start

### Prerequisites
- Python 3.7+ (with `python` or `python3` command available)
- Node.js 18+ and npm
- Git

### Test Your Setup

**Windows:**
```bash
test_scanner.bat
```

**Mac/Linux:**
```bash
chmod +x test_scanner.sh
./test_scanner.sh
```

This will verify all dependencies are installed correctly.

### Run the Web App

```bash
cd web
npm install
npm run dev
```

Visit **http://localhost:3000** and test with:
- **URL:** `https://github.com/vaibhavjha100/marketminer`
- **Branch:** `master`

### Debugging

If the progress gets stuck at 90-95%:
1. Open browser Developer Tools (F12)
2. Check Console tab for detailed logs
3. Check Network tab for `/api/scan` request status
4. See [`DEBUGGING_GUIDE.md`](DEBUGGING_GUIDE.md) for detailed troubleshooting

### Using Bob Mode

1. Open this project in VS Code with IBM Bob
2. Switch to **Security Report** mode
3. Provide a GitHub repository URL and branch
4. Watch Bob generate your security report

## 🔍 What We Scan For

### Critical Issues
- Hardcoded credentials (API keys, passwords, tokens)
- SQL injection patterns
- Unsafe eval/exec usage

### High Priority
- Secrets in configuration files
- Insecure string concatenation in queries
- Path traversal vulnerabilities

### Medium Priority
- Missing input validation
- Weak cryptographic practices
- XSS patterns in web applications

## 📊 Report Features

- **Security Score** (0-100) based on findings
- **Severity Breakdown** (Critical, High, Medium, Low)
- **File & Line References** for every finding
- **Plain-English Explanations** of each vulnerability
- **Specific Fix Recommendations** with code examples
- **Prioritized Action Items** for remediation

## 🏗️ Project Structure

```
ShipSafe/
├── .bob/
│   ├── modes/                    # Bob custom mode definitions
│   └── rules-security-report/    # Mode-specific instructions
├── scanners/                     # Security scanning tools
├── templates/                    # Report and workflow templates
├── reports/                      # Generated security reports
├── temp_repos/                   # Temporary repository clones
└── README.md
```

## 🛠️ Technology Stack

- **IBM Bob** - AI-powered code analysis and report generation
- **Python** - Pattern-based security scanning
- **Git** - Repository cloning and management
- **Markdown** - Report formatting

## 📖 Usage Example

```
User: Scan https://github.com/example/my-app main

Bob: Cloning repository...
     Running security scans...
     Analyzing findings...
     Generating report...
     
     ✅ Security report generated: reports/SECURITY_REPORT_2026-05-17.md
     
     Security Score: 72/100
     - 2 Critical issues found
     - 3 High priority issues
     - 5 Medium priority issues
```

## 🎯 Success Criteria

✅ Scan completes in under 5 minutes  
✅ Identifies real vulnerabilities with high confidence  
✅ Provides actionable remediation guidance  
✅ Generates professional, readable reports  
✅ Works with any public GitHub repository  

## 🔮 Future Enhancements

- Support for private repositories
- CI/CD integration
- HTML reports with charts
- Multi-language support expansion
- Historical trend analysis
- Custom rule definitions

## 📝 License

MIT License - Built for IBM Bob Hackathon 2026

## 🤝 Contributing

This is a hackathon project. Contributions welcome after initial release.

---

**Built with ❤️ using IBM Bob**
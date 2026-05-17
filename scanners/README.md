# ShipSafe Security Scanners

This directory contains security scanning tools used by the ShipSafe Security Report Agent.

## Pattern Scanner

**File:** `pattern_scanner.py`

A lightweight, regex-based security scanner that identifies common vulnerabilities in source code.

### Usage

```bash
python scanners/pattern_scanner.py <directory_path>
```

### Output Format

The scanner outputs JSON with the following structure:

```json
{
  "scan_summary": {
    "directory": "/path/to/repo",
    "total_findings": 15,
    "security_score": 72,
    "risk_level": "Medium Risk",
    "severity_breakdown": {
      "critical": 2,
      "high": 3,
      "medium": 5,
      "low": 5
    }
  },
  "findings": [
    {
      "file": "src/config.py",
      "line": 15,
      "column": 5,
      "category": "hardcoded_credentials",
      "severity": "critical",
      "description": "Hardcoded API key detected",
      "snippet": "API_KEY = \"sk_live_abc123xyz789\"",
      "matched_text": "API_KEY = \"sk_live_abc123xyz789\""
    }
  ]
}
```

### Vulnerability Categories

#### Critical Severity
- **Hardcoded Credentials:** API keys, passwords, tokens, AWS keys
- **SQL Injection:** String concatenation in queries
- **Command Injection:** Unsafe shell command execution

#### High Severity
- **Unsafe Eval/Exec:** Dynamic code execution
- **Insecure Deserialization:** Pickle, YAML unsafe loading
- **Path Traversal:** Unvalidated file operations

#### Medium Severity
- **Weak Cryptography:** MD5, SHA1 usage
- **XSS Patterns:** innerHTML, document.write
- **Debug Code:** Sensitive data in logs

#### Low Severity
- **Weak Random:** Non-cryptographic random
- **Path Traversal Patterns:** Relative paths
- **Debug Mode:** Debug flags enabled

### Supported File Types

- Python (`.py`)
- JavaScript/TypeScript (`.js`, `.ts`, `.jsx`, `.tsx`)
- Java (`.java`)
- PHP (`.php`)
- Ruby (`.rb`)
- Go (`.go`)
- Rust (`.rs`)
- C/C++ (`.c`, `.cpp`)
- C# (`.cs`)
- Swift (`.swift`)
- Kotlin (`.kt`)
- Scala (`.scala`)
- Shell (`.sh`, `.bash`)
- SQL (`.sql`)
- Environment (`.env`)

### Skipped Directories

The scanner automatically skips:
- `.git`
- `node_modules`
- `venv`
- `__pycache__`
- `dist`
- `build`
- `.vscode`
- `.idea`
- `vendor`
- `target`

### Security Score Calculation

```
Security Score = 100 - (Critical × 20 + High × 10 + Medium × 5 + Low × 2)
```

**Risk Levels:**
- 90-100: Low Risk
- 70-89: Medium Risk
- 50-69: High Risk
- 0-49: Critical Risk

### Example

```bash
# Scan a repository
python scanners/pattern_scanner.py temp_repos/my-app

# Save output to file
python scanners/pattern_scanner.py temp_repos/my-app > scan_results.json
```

### Limitations

- Pattern-based detection (may have false positives)
- Does not perform dynamic analysis
- Cannot detect logic vulnerabilities
- Requires manual verification of findings
- Not a replacement for comprehensive security audits

### Future Enhancements

- Integration with Semgrep for more accurate detection
- Support for custom rule definitions
- Configuration file for pattern customization
- Severity level adjustments
- Whitelist/ignore patterns
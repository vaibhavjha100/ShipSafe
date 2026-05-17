#!/usr/bin/env python3
"""
ShipSafe Pattern Scanner
Scans source code for common security vulnerabilities using regex patterns.
"""

import re
import os
import json
import sys
from pathlib import Path
from typing import List, Dict, Tuple

# Security vulnerability patterns
# Format: (pattern, severity, description)
PATTERNS = {
    "hardcoded_credentials": [
        (r'password\s*=\s*["\'][^"\']{8,}["\']', "critical", "Hardcoded password detected"),
        (r'api[_-]?key\s*=\s*["\'][^"\']{20,}["\']', "critical", "Hardcoded API key detected"),
        (r'secret[_-]?key\s*=\s*["\'][^"\']{20,}["\']', "critical", "Hardcoded secret key detected"),
        (r'access[_-]?token\s*=\s*["\'][^"\']{20,}["\']', "critical", "Hardcoded access token detected"),
        (r'private[_-]?key\s*=\s*["\'][^"\']{20,}["\']', "critical", "Hardcoded private key detected"),
        (r'aws[_-]?access[_-]?key[_-]?id\s*=\s*["\']AKIA[0-9A-Z]{16}["\']', "critical", "AWS access key detected"),
        (r'AKIA[0-9A-Z]{16}', "critical", "AWS access key ID pattern detected"),
    ],
    "sql_injection": [
        (r'execute\s*\(\s*["\'].*\+.*["\']', "high", "Potential SQL injection via string concatenation"),
        (r'query\s*\(\s*["\'].*\+.*["\']', "high", "Potential SQL injection via string concatenation"),
        (r'SELECT\s+.*\+.*FROM', "high", "SQL query with string concatenation"),
        (r'INSERT\s+INTO\s+.*\+', "high", "INSERT query with string concatenation"),
        (r'UPDATE\s+.*SET\s+.*\+', "high", "UPDATE query with string concatenation"),
        (r'DELETE\s+FROM\s+.*\+', "high", "DELETE query with string concatenation"),
        (r'\.format\s*\(.*SELECT', "high", "SQL query using string formatting"),
        (r'f["\']SELECT.*\{', "high", "SQL query using f-string interpolation"),
    ],
    "unsafe_eval": [
        (r'\beval\s*\(', "high", "Unsafe use of eval() function"),
        (r'\bexec\s*\(', "high", "Unsafe use of exec() function"),
        (r'__import__\s*\(', "medium", "Dynamic import detected"),
        (r'compile\s*\(.*exec', "high", "Dynamic code compilation and execution"),
    ],
    "command_injection": [
        (r'os\.system\s*\(.*\+', "high", "Command injection via os.system with concatenation"),
        (r'subprocess\.call\s*\(.*\+', "high", "Command injection via subprocess with concatenation"),
        (r'subprocess\.run\s*\(.*shell\s*=\s*True', "high", "Subprocess with shell=True is dangerous"),
        (r'os\.popen\s*\(', "medium", "Use of os.popen can be unsafe"),
    ],
    "path_traversal": [
        (r'open\s*\(.*\+.*["\']', "medium", "File path concatenation may allow path traversal"),
        (r'os\.path\.join\s*\(.*input', "medium", "Path join with user input"),
        (r'\.\./', "low", "Relative path traversal pattern detected"),
    ],
    "insecure_deserialization": [
        (r'pickle\.loads\s*\(', "high", "Unsafe pickle deserialization"),
        (r'yaml\.load\s*\((?!.*Loader)', "high", "Unsafe YAML loading without safe loader"),
        (r'marshal\.loads\s*\(', "medium", "Unsafe marshal deserialization"),
    ],
    "weak_crypto": [
        (r'hashlib\.md5\s*\(', "medium", "MD5 is cryptographically broken"),
        (r'hashlib\.sha1\s*\(', "medium", "SHA1 is cryptographically weak"),
        (r'random\.random\s*\(', "low", "Use secrets module for cryptographic randomness"),
    ],
    "xss_patterns": [
        (r'innerHTML\s*=\s*.*\+', "medium", "Potential XSS via innerHTML with concatenation"),
        (r'document\.write\s*\(.*\+', "medium", "Potential XSS via document.write"),
        (r'dangerouslySetInnerHTML', "medium", "React dangerouslySetInnerHTML usage"),
    ],
    "debug_code": [
        (r'DEBUG\s*=\s*True', "low", "Debug mode enabled"),
        (r'console\.log\s*\(.*password', "medium", "Password logged to console"),
        (r'print\s*\(.*password', "medium", "Password printed to output"),
    ],
}

# File extensions to scan
SCANNABLE_EXTENSIONS = {
    '.py', '.js', '.ts', '.jsx', '.tsx', '.java', '.php', 
    '.rb', '.go', '.rs', '.c', '.cpp', '.cs', '.swift',
    '.kt', '.scala', '.sh', '.bash', '.sql', '.env'
}

# Directories to skip
SKIP_DIRECTORIES = {
    '.git', 'node_modules', 'venv', '__pycache__', 'dist', 
    'build', '.vscode', '.idea', 'vendor', 'target'
}


def should_scan_file(filepath: Path) -> bool:
    """Determine if a file should be scanned."""
    return filepath.suffix.lower() in SCANNABLE_EXTENSIONS


def scan_file(filepath: Path) -> List[Dict]:
    """Scan a single file for security vulnerabilities."""
    findings = []
    
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            lines = f.readlines()
            
        for line_num, line in enumerate(lines, 1):
            # Skip comments (basic detection)
            stripped = line.strip()
            if stripped.startswith('#') or stripped.startswith('//'):
                continue
                
            for category, patterns in PATTERNS.items():
                for pattern, severity, description in patterns:
                    matches = re.finditer(pattern, line, re.IGNORECASE)
                    for match in matches:
                        findings.append({
                            "file": str(filepath),
                            "line": line_num,
                            "column": match.start() + 1,
                            "category": category,
                            "severity": severity,
                            "description": description,
                            "snippet": line.strip()[:100],  # Limit snippet length
                            "matched_text": match.group(0)[:50]  # Show what matched
                        })
    except Exception as e:
        # Silently skip files that can't be read
        pass
    
    return findings


def scan_directory(directory: Path) -> List[Dict]:
    """Recursively scan a directory for security vulnerabilities."""
    all_findings = []
    
    for root, dirs, files in os.walk(directory):
        # Remove skip directories from the walk
        dirs[:] = [d for d in dirs if d not in SKIP_DIRECTORIES]
        
        for file in files:
            filepath = Path(root) / file
            if should_scan_file(filepath):
                findings = scan_file(filepath)
                all_findings.extend(findings)
    
    return all_findings


def deduplicate_findings(findings: List[Dict]) -> List[Dict]:
    """Remove duplicate findings based on file, line, and category."""
    seen = set()
    unique_findings = []
    
    for finding in findings:
        key = (finding['file'], finding['line'], finding['category'])
        if key not in seen:
            seen.add(key)
            unique_findings.append(finding)
    
    return unique_findings


def calculate_security_score(findings: List[Dict], total_files: int = 1) -> Tuple[int, Dict[str, int]]:
    """
    Calculate security score based on findings with nuanced weighting.
    
    Scoring methodology:
    - Start with base score of 100
    - Apply weighted deductions with diminishing returns
    - Consider severity distribution and repository size
    - Ensure realistic score range (rarely 0 or 100)
    """
    severity_counts = {
        "critical": 0,
        "high": 0,
        "medium": 0,
        "low": 0
    }
    
    for finding in findings:
        severity = finding['severity']
        if severity in severity_counts:
            severity_counts[severity] += 1
    
    # If no findings, return perfect score
    if sum(severity_counts.values()) == 0:
        return 100, severity_counts
    
    # Base score starts at 100
    score = 100.0
    
    # Calculate weighted impact with diminishing returns
    # Using logarithmic scaling to prevent score from dropping too quickly
    
    # Critical issues: Heavy impact but with diminishing returns
    if severity_counts['critical'] > 0:
        # First critical: -15 points, subsequent ones have less impact
        critical_impact = 15 + (severity_counts['critical'] - 1) * 8
        # Cap critical impact at 40 points
        critical_impact = min(critical_impact, 40)
        score -= critical_impact
    
    # High severity: Moderate impact with diminishing returns
    if severity_counts['high'] > 0:
        # First high: -8 points, subsequent ones have less impact
        high_impact = 8 + (severity_counts['high'] - 1) * 4
        # Cap high impact at 25 points
        high_impact = min(high_impact, 25)
        score -= high_impact
    
    # Medium severity: Lower impact with diminishing returns
    if severity_counts['medium'] > 0:
        # First medium: -4 points, subsequent ones have less impact
        medium_impact = 4 + (severity_counts['medium'] - 1) * 2
        # Cap medium impact at 15 points
        medium_impact = min(medium_impact, 15)
        score -= medium_impact
    
    # Low severity: Minimal impact
    if severity_counts['low'] > 0:
        # First low: -2 points, subsequent ones have less impact
        low_impact = 2 + (severity_counts['low'] - 1) * 0.5
        # Cap low impact at 8 points
        low_impact = min(low_impact, 8)
        score -= low_impact
    
    # Apply repository size factor
    # If there are many findings relative to files, apply additional penalty
    if total_files > 0:
        findings_per_file = sum(severity_counts.values()) / total_files
        if findings_per_file > 2:  # More than 2 findings per file on average
            # Apply up to 10 point penalty for widespread issues
            size_penalty = min(10, (findings_per_file - 2) * 2)
            score -= size_penalty
    
    # Apply severity distribution penalty
    # If critical and high issues dominate, apply additional penalty
    total_findings = sum(severity_counts.values())
    critical_high_ratio = (severity_counts['critical'] + severity_counts['high']) / total_findings
    if critical_high_ratio > 0.5:  # More than 50% are critical or high
        distribution_penalty = (critical_high_ratio - 0.5) * 10
        score -= distribution_penalty
    
    # Ensure score is between 0 and 100
    score = max(0, min(100, round(score)))
    
    return int(score), severity_counts


def get_risk_level(score: int) -> str:
    """Determine risk level based on security score."""
    if score >= 90:
        return "Low Risk"
    elif score >= 70:
        return "Medium Risk"
    elif score >= 50:
        return "High Risk"
    else:
        return "Critical Risk"


def main():
    """Main entry point for the scanner."""
    if len(sys.argv) < 2:
        print("Usage: python pattern_scanner.py <directory_path>", file=sys.stderr)
        sys.exit(1)
    
    directory = Path(sys.argv[1])
    
    if not directory.exists():
        print(f"Error: Directory '{directory}' does not exist", file=sys.stderr)
        sys.exit(1)
    
    if not directory.is_dir():
        print(f"Error: '{directory}' is not a directory", file=sys.stderr)
        sys.exit(1)
    
    # Count total scannable files for scoring context
    total_files = 0
    for root, dirs, files in os.walk(directory):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRECTORIES]
        for file in files:
            filepath = Path(root) / file
            if should_scan_file(filepath):
                total_files += 1
    
    # Scan the directory
    findings = scan_directory(directory)
    
    # Deduplicate findings
    findings = deduplicate_findings(findings)
    
    # Sort by severity (critical first) and then by file
    severity_order = {"critical": 0, "high": 1, "medium": 2, "low": 3}
    findings.sort(key=lambda x: (severity_order.get(x['severity'], 4), x['file'], x['line']))
    
    # Calculate security score with file count context
    score, severity_counts = calculate_security_score(findings, total_files)
    risk_level = get_risk_level(score)
    
    # Prepare output
    output = {
        "scan_summary": {
            "directory": str(directory),
            "total_findings": len(findings),
            "security_score": score,
            "risk_level": risk_level,
            "severity_breakdown": severity_counts,
            "files_scanned": total_files
        },
        "findings": findings
    }
    
    # Output as JSON
    print(json.dumps(output, indent=2))


if __name__ == "__main__":
    main()

# Made with Bob

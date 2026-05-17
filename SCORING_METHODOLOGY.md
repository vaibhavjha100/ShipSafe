# ShipSafe Security Score Methodology

## Overview

The security score is calculated on a scale of 0-100, where:
- **90-100**: Low Risk (Excellent security posture)
- **70-89**: Medium Risk (Good with some concerns)
- **50-69**: High Risk (Significant issues to address)
- **0-49**: Critical Risk (Immediate action required)

## Scoring Algorithm

### Base Score
All repositories start with a base score of **100 points**.

### Deduction System with Diminishing Returns

The scoring system uses **diminishing returns** to prevent scores from dropping too quickly while still reflecting the severity of issues.

#### Critical Severity Issues
- **First critical issue**: -15 points
- **Each additional critical**: -8 points
- **Maximum deduction**: 40 points

**Example:**
- 1 critical issue: 100 - 15 = **85 points**
- 2 critical issues: 100 - 23 = **77 points**
- 3 critical issues: 100 - 31 = **69 points**
- 5 critical issues: 100 - 40 = **60 points** (capped)

#### High Severity Issues
- **First high issue**: -8 points
- **Each additional high**: -4 points
- **Maximum deduction**: 25 points

**Example:**
- 1 high issue: 100 - 8 = **92 points**
- 3 high issues: 100 - 16 = **84 points**
- 5 high issues: 100 - 24 = **76 points**

#### Medium Severity Issues
- **First medium issue**: -4 points
- **Each additional medium**: -2 points
- **Maximum deduction**: 15 points

**Example:**
- 1 medium issue: 100 - 4 = **96 points**
- 5 medium issues: 100 - 12 = **88 points**

#### Low Severity Issues
- **First low issue**: -2 points
- **Each additional low**: -0.5 points
- **Maximum deduction**: 8 points

**Example:**
- 1 low issue: 100 - 2 = **98 points**
- 10 low issues: 100 - 6.5 = **93.5 points**

### Additional Factors

#### Repository Size Factor
If there are many findings relative to the number of files scanned:
- **Threshold**: More than 2 findings per file on average
- **Penalty**: Up to 10 additional points
- **Formula**: `min(10, (findings_per_file - 2) * 2)`

**Example:**
- 50 findings in 10 files = 5 findings/file
- Size penalty: `min(10, (5 - 2) * 2)` = **6 points**

#### Severity Distribution Factor
If critical and high severity issues dominate the findings:
- **Threshold**: More than 50% of findings are critical or high
- **Penalty**: Up to 5 additional points
- **Formula**: `(critical_high_ratio - 0.5) * 10`

**Example:**
- 20 total findings: 8 critical, 7 high, 5 medium
- Critical+High ratio: 15/20 = 75%
- Distribution penalty: `(0.75 - 0.5) * 10` = **2.5 points**

## Scoring Examples

### Example 1: Clean Repository
- **Findings**: 0 critical, 0 high, 2 medium, 5 low
- **Calculation**:
  - Base: 100
  - Medium: -4 + (-2 * 1) = -6
  - Low: -2 + (-0.5 * 4) = -4
  - **Final Score: 90** (Low Risk)

### Example 2: Minor Issues
- **Findings**: 0 critical, 1 high, 5 medium, 10 low
- **Calculation**:
  - Base: 100
  - High: -8
  - Medium: -4 + (-2 * 4) = -12
  - Low: -2 + (-0.5 * 9) = -6.5
  - **Final Score: 73.5 → 74** (Medium Risk)

### Example 3: Moderate Issues
- **Findings**: 1 critical, 3 high, 8 medium, 15 low
- **Calculation**:
  - Base: 100
  - Critical: -15
  - High: -8 + (-4 * 2) = -16
  - Medium: -4 + (-2 * 7) = -15 (capped)
  - Low: -2 + (-0.5 * 14) = -8 (capped)
  - **Final Score: 46** (Critical Risk)

### Example 4: Severe Issues
- **Findings**: 5 critical, 10 high, 20 medium, 30 low
- **Files**: 50 files scanned
- **Calculation**:
  - Base: 100
  - Critical: -15 + (-8 * 4) = -40 (capped)
  - High: -8 + (-4 * 9) = -25 (capped)
  - Medium: -4 + (-2 * 19) = -15 (capped)
  - Low: -2 + (-0.5 * 29) = -8 (capped)
  - Subtotal: 100 - 88 = 12
  - Size penalty: 65 findings / 50 files = 1.3 findings/file (no penalty)
  - Distribution: (15/65) = 23% critical+high (no penalty)
  - **Final Score: 12** (Critical Risk)

### Example 5: Widespread Issues
- **Findings**: 2 critical, 5 high, 15 medium, 20 low
- **Files**: 10 files scanned
- **Calculation**:
  - Base: 100
  - Critical: -15 + (-8 * 1) = -23
  - High: -8 + (-4 * 4) = -24
  - Medium: -4 + (-2 * 14) = -15 (capped)
  - Low: -2 + (-0.5 * 19) = -8 (capped)
  - Subtotal: 100 - 70 = 30
  - Size penalty: 42 findings / 10 files = 4.2 findings/file
    - Penalty: `min(10, (4.2 - 2) * 2)` = -4.4
  - Distribution: (7/42) = 16.7% critical+high (no penalty)
  - **Final Score: 25.6 → 26** (Critical Risk)

## Why This Approach?

### 1. Diminishing Returns
- Prevents unrealistic scores (rarely 0 or 100)
- First issue of each severity has the most impact
- Additional issues matter but don't cause score to plummet
- Reflects reality: 10 critical issues isn't 10x worse than 1

### 2. Severity Weighting
- Critical issues have 2x impact of high issues
- High issues have 2x impact of medium issues
- Medium issues have 2x impact of low issues
- Reflects actual security risk hierarchy

### 3. Context Awareness
- Repository size matters (findings per file ratio)
- Severity distribution matters (critical/high concentration)
- Provides more nuanced assessment

### 4. Realistic Range
- Very few repositories will score 0 or 100
- Most scores fall in 30-85 range
- Easier to track improvements over time
- More actionable feedback

## Score Interpretation

### 90-100: Low Risk ✅
- Excellent security posture
- Few or no significant issues
- Minor improvements recommended
- Safe for production deployment

### 70-89: Medium Risk ⚠️
- Good security with some concerns
- Address high/medium issues soon
- Schedule security review
- Generally safe but needs attention

### 50-69: High Risk 🔶
- Significant security concerns
- Multiple high-severity issues
- Fix before next release
- Consider blocking deployment

### 0-49: Critical Risk 🔴
- Immediate action required
- Critical vulnerabilities present
- Block production deployment
- Notify security team immediately

## Continuous Improvement

Track your score over time:
- **Initial scan**: Establish baseline
- **After fixes**: Measure improvement
- **Regular scans**: Monitor regression
- **Goal**: Maintain score above 70

## Limitations

This scoring system:
- Uses pattern matching (may have false positives)
- Cannot detect all vulnerability types
- Doesn't replace manual security review
- Should be part of comprehensive security strategy

## Best Practices

1. **Run scans regularly** (every commit or PR)
2. **Fix critical issues immediately**
3. **Address high issues within 1 week**
4. **Schedule medium issues for next sprint**
5. **Track low issues for maintenance**
6. **Aim for score above 80**
7. **Never deploy with score below 50**
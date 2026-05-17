# ShipSafe Web Application

Modern web interface for the ShipSafe Security Report Agent.

## Quick Start

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

**Note:** The app uses standard Next.js build mode. If you need standalone mode for Docker deployment, you can:
1. Add `output: 'standalone'` to `next.config.js`
2. Use `npm run start:standalone` instead of `npm start`

## Features

- 🔍 **GitHub Repository Scanning** - Enter any public GitHub repo URL
- ⚡ **Fast Analysis** - Complete security scan in 2-5 minutes
- 📊 **Security Score** - 0-100 score with risk level assessment
- 🎯 **Detailed Findings** - Categorized by severity (Critical, High, Medium, Low)
- 📝 **Comprehensive Reports** - Markdown reports with explanations and fixes
- 💾 **Download & Copy** - Export reports for sharing

## Project Structure

```
web/
├── app/                    # Next.js App Router
│   ├── api/scan/          # Scan API endpoint
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Landing page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ScanForm.tsx       # Input form
│   ├── LoadingState.tsx   # Loading UI
│   └── ReportDisplay.tsx  # Results display
├── lib/                   # Utilities
│   ├── types.ts           # TypeScript types
│   └── scanner.ts         # Scanner integration
└── public/                # Static assets
```

## How It Works

1. **User Input** - Enter GitHub repository URL and branch name
2. **Repository Clone** - System clones the repository
3. **Security Scan** - Python scanner analyzes code for vulnerabilities
4. **Report Generation** - Findings are formatted into readable report
5. **Results Display** - Security score, findings, and recommendations shown

## API Endpoint

### POST /api/scan

**Request:**
```json
{
  "repoUrl": "https://github.com/username/repository",
  "branch": "main"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "scan_summary": {
      "security_score": 72,
      "risk_level": "Medium Risk",
      "total_findings": 18,
      "severity_breakdown": {
        "critical": 2,
        "high": 3,
        "medium": 5,
        "low": 8
      }
    },
    "findings": [...],
    "report": "# Security Report...",
    "repo_name": "username_repository",
    "branch": "main"
  }
}
```

## Environment Variables

No environment variables required for basic operation.

Optional:
- `PYTHON_PATH` - Custom Python executable path
- `SCANNER_PATH` - Custom scanner script path

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Manual Deployment

1. Build the application: `npm run build`
2. Start the server: `npm start`
3. Ensure Python 3.7+ is available on the server
4. Ensure the scanner script is accessible

## Technology Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Markdown:** React Markdown
- **Backend:** Next.js API Routes (Serverless)

## Scanner Integration

The web app integrates with the existing Python pattern scanner:
- Located at `../scanners/pattern_scanner.py`
- Detects 30+ vulnerability patterns
- Supports 15+ programming languages
- Outputs structured JSON results

## Security Considerations

- Repository clones are temporary and cleaned up after scanning
- No data is stored permanently
- Scans are isolated per request
- Public repositories only (no authentication required)

## Troubleshooting

### Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

### Scanner Not Found

Ensure the scanner script exists at `../scanners/pattern_scanner.py` relative to the web directory.

### Python Not Available

Install Python 3.7+ and ensure it's in your PATH:
```bash
python --version
```

## Development

### Adding New Features

1. Create component in `components/`
2. Add types to `lib/types.ts`
3. Update API route if needed
4. Test locally before deploying

### Styling

Uses Tailwind CSS with custom configuration:
- Primary color: Blue (#2563eb)
- Severity colors: Red, Orange, Yellow, Green
- Custom animations and transitions

## License

MIT License - Built for IBM Bob Hackathon 2026

## Support

For issues or questions, refer to the main project documentation in the parent directory.
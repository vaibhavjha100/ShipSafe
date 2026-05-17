# ShipSafe Debugging Guide

## Testing the Stuck-at-90% Fix

### Quick Test

1. **Start the development server:**
   ```bash
   cd web
   npm install
   npm run dev
   ```

2. **Open browser console:**
   - Open http://localhost:3000
   - Press F12 to open Developer Tools
   - Go to Console tab

3. **Run a test scan:**
   - Enter URL: `https://github.com/vaibhavjha100/marketminer`
   - Enter branch: `master`
   - Click "Generate Security Report"

4. **Watch the console logs:**
   You should see:
   ```
   Starting scan for: https://github.com/vaibhavjha100/marketminer branch: master
   Stage: scanning
   Stage: analyzing
   Stage: generating
   Waiting for API response...
   API response status: 200
   API response data: {success: true, data: {...}}
   Setting results and completing...
   Scan complete!
   ```

5. **Check the Network tab:**
   - Go to Network tab in Developer Tools
   - Look for the `/api/scan` request
   - Check if it returns 200 OK
   - Check the response payload

### Common Issues and Solutions

#### Issue 1: API Returns 500 Error

**Symptoms:**
- Console shows: `API response status: 500`
- Error message displayed in UI

**Possible Causes:**
1. Python not installed or not in PATH
2. Scanner script not found
3. Git not installed
4. Repository clone failed

**Solutions:**
1. Check Python installation:
   ```bash
   python --version
   # or
   python3 --version
   ```

2. Check Git installation:
   ```bash
   git --version
   ```

3. Check scanner exists:
   ```bash
   ls ../scanners/pattern_scanner.py
   ```

4. Test scanner manually:
   ```bash
   cd ..
   python scanners/pattern_scanner.py demo/
   ```

#### Issue 2: Progress Stuck at 95%

**Symptoms:**
- Progress bar reaches 95% but never completes
- No error shown
- Console shows "Waiting for API response..." but nothing after

**Possible Causes:**
1. API request timeout
2. CORS issue
3. Network error
4. API not responding

**Solutions:**
1. Check if API is running:
   - Look for `[API] Scan request received` in terminal
   - If not present, API route isn't being hit

2. Check for CORS errors in console

3. Increase timeout in `web/app/api/scan/route.ts`:
   ```typescript
   export const maxDuration = 600; // 10 minutes
   ```

4. Test API directly with curl:
   ```bash
   curl -X POST http://localhost:3000/api/scan \
     -H "Content-Type: application/json" \
     -d '{"repoUrl":"https://github.com/vaibhavjha100/marketminer","branch":"master"}'
   ```

#### Issue 3: Scanner Fails

**Symptoms:**
- Console shows: `[API] Scanner execution failed`
- Error about Python or scanner

**Solutions:**
1. Check Python path in scanner.ts:
   ```typescript
   // Try 'python3' instead of 'python'
   const { stdout, stderr } = await execAsync(`python3 "${scannerPath}" "${directory}"`);
   ```

2. Make scanner executable:
   ```bash
   chmod +x ../scanners/pattern_scanner.py
   ```

3. Add Python shebang to scanner:
   ```python
   #!/usr/bin/env python3
   ```

#### Issue 4: Repository Clone Fails

**Symptoms:**
- Console shows: `[API] Failed to clone repository`
- Error about git or authentication

**Solutions:**
1. Test git clone manually:
   ```bash
   git clone -b master --depth 1 https://github.com/vaibhavjha100/marketminer test_clone
   ```

2. Check if repository is public

3. Check branch name (case-sensitive):
   - `master` vs `main`
   - Use GitHub UI to verify branch name

4. Check network connectivity

### Detailed Logging

The app now has comprehensive logging at every step:

**Frontend Logs (Browser Console):**
- `Starting scan for: ...` - Scan initiated
- `Stage: scanning` - Progress updates
- `Waiting for API response...` - Before API call completes
- `API response status: 200` - API responded
- `API response data: {...}` - Full response
- `Setting results and completing...` - About to show results
- `Scan complete!` - Success

**Backend Logs (Terminal):**
- `[API] Scan request received` - Request received
- `[API] Request params: {...}` - Input validation
- `[API] Cloning repository...` - Git clone starting
- `[API] Repository cloned successfully` - Clone complete
- `[API] Running scanner...` - Scanner starting
- `[API] Scanner completed. Findings: X` - Scanner done
- `[API] Generating report...` - Report generation
- `[API] Report generated successfully` - Report done
- `[API] Sending success response` - Returning to frontend

### Manual Testing Checklist

- [ ] Install dependencies: `npm install`
- [ ] Start dev server: `npm run dev`
- [ ] Open browser to http://localhost:3000
- [ ] Open Developer Tools (F12)
- [ ] Go to Console tab
- [ ] Enter test URL: `https://github.com/vaibhavjha100/marketminer`
- [ ] Enter branch: `master`
- [ ] Click "Generate Security Report"
- [ ] Watch console for logs
- [ ] Verify progress advances: 25% → 50% → 75% → 95%
- [ ] Verify API completes successfully
- [ ] Verify results are displayed
- [ ] Check Network tab for `/api/scan` request
- [ ] Verify response is 200 OK
- [ ] Verify response has `success: true`
- [ ] Verify `data` object contains scan results

### Expected Behavior

1. **Progress Bar:**
   - Starts at 0% (Cloning Repository)
   - Advances to 25% after 2 seconds
   - Advances to 50% after 4 seconds (Scanning Code)
   - Advances to 75% after 6 seconds (Analyzing Results)
   - Advances to 95% (Generating Report)
   - Waits for API to complete
   - Shows 95% for ~800ms
   - Transitions to results display

2. **API Call:**
   - Takes 10-60 seconds depending on repo size
   - Returns JSON with `success: true`
   - Includes `data` object with scan results
   - Frontend waits for completion before showing results

3. **Error Handling:**
   - Any error shows error state
   - Error message displayed to user
   - Progress stops
   - "Try Again" button shown

### Production Testing

For production deployment on Vercel:

1. **Deploy:**
   ```bash
   vercel --prod
   ```

2. **Test deployed app:**
   - Visit Vercel URL
   - Open browser console
   - Run test scan
   - Check logs in Vercel dashboard

3. **Check Vercel logs:**
   - Go to Vercel dashboard
   - Select your project
   - Go to "Logs" tab
   - Look for `[API]` prefixed logs

### Performance Notes

- **Small repos (<100 files):** 10-20 seconds
- **Medium repos (100-500 files):** 20-40 seconds
- **Large repos (500+ files):** 40-60 seconds
- **Very large repos (1000+ files):** May timeout (5 min limit)

### Troubleshooting Commands

```bash
# Check if Python is available
python --version
python3 --version

# Check if Git is available
git --version

# Test scanner directly
cd ..
python scanners/pattern_scanner.py demo/

# Test git clone
git clone -b master --depth 1 https://github.com/vaibhavjha100/marketminer test_repo

# Check Next.js build
cd web
npm run build

# Start production server
npm start

# Check for port conflicts
netstat -ano | findstr :3000  # Windows
lsof -i :3000  # Mac/Linux
```

### Getting Help

If the issue persists:

1. **Collect logs:**
   - Browser console output
   - Terminal output
   - Network tab details

2. **Check versions:**
   ```bash
   node --version
   npm --version
   python --version
   git --version
   ```

3. **Verify file structure:**
   ```bash
   ls -la web/
   ls -la scanners/
   ls -la templates/
   ```

4. **Test each component:**
   - Test scanner: `python scanners/pattern_scanner.py demo/`
   - Test API: Use curl or Postman
   - Test frontend: Check console logs
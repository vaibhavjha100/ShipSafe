#!/bin/bash

echo "=== ShipSafe Scanner Test ==="
echo ""

# Check Python
echo "1. Checking Python..."
if command -v python3 &> /dev/null; then
    echo "✓ Python3 found: $(python3 --version)"
    PYTHON_CMD="python3"
elif command -v python &> /dev/null; then
    echo "✓ Python found: $(python --version)"
    PYTHON_CMD="python"
else
    echo "✗ Python not found!"
    exit 1
fi

# Check Git
echo ""
echo "2. Checking Git..."
if command -v git &> /dev/null; then
    echo "✓ Git found: $(git --version)"
else
    echo "✗ Git not found!"
    exit 1
fi

# Check scanner exists
echo ""
echo "3. Checking scanner..."
if [ -f "scanners/pattern_scanner.py" ]; then
    echo "✓ Scanner found: scanners/pattern_scanner.py"
else
    echo "✗ Scanner not found!"
    exit 1
fi

# Test scanner on demo
echo ""
echo "4. Testing scanner on demo directory..."
if [ -d "demo" ]; then
    echo "Running: $PYTHON_CMD scanners/pattern_scanner.py demo/"
    $PYTHON_CMD scanners/pattern_scanner.py demo/
    if [ $? -eq 0 ]; then
        echo "✓ Scanner executed successfully"
    else
        echo "✗ Scanner failed"
        exit 1
    fi
else
    echo "⚠ Demo directory not found, skipping test"
fi

# Test git clone
echo ""
echo "5. Testing git clone..."
TEST_REPO="https://github.com/octocat/Hello-World"
TEST_DIR="test_clone_$$"
echo "Cloning: $TEST_REPO"
git clone --depth 1 "$TEST_REPO" "$TEST_DIR" &> /dev/null
if [ $? -eq 0 ]; then
    echo "✓ Git clone successful"
    rm -rf "$TEST_DIR"
else
    echo "✗ Git clone failed"
    exit 1
fi

# Check Node.js
echo ""
echo "6. Checking Node.js..."
if command -v node &> /dev/null; then
    echo "✓ Node.js found: $(node --version)"
else
    echo "✗ Node.js not found!"
    exit 1
fi

# Check npm
echo ""
echo "7. Checking npm..."
if command -v npm &> /dev/null; then
    echo "✓ npm found: $(npm --version)"
else
    echo "✗ npm not found!"
    exit 1
fi

# Check web dependencies
echo ""
echo "8. Checking web dependencies..."
if [ -d "web/node_modules" ]; then
    echo "✓ Dependencies installed"
else
    echo "⚠ Dependencies not installed. Run: cd web && npm install"
fi

echo ""
echo "=== All checks passed! ==="
echo ""
echo "To start the app:"
echo "  cd web"
echo "  npm run dev"
echo ""
echo "Then visit: http://localhost:3000"

# Made with Bob

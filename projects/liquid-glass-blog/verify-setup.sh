#!/bin/bash

# Liquid Glass Blog - Setup Verification Script
# This script verifies that all necessary files and configurations are in place

echo "🔍 Verifying Liquid Glass Blog Setup..."
echo ""

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

ERRORS=0
WARNINGS=0

# Function to check if file exists
check_file() {
    if [ -f "$1" ]; then
        echo -e "${GREEN}✓${NC} $1"
    else
        echo -e "${RED}✗${NC} $1 - MISSING"
        ((ERRORS++))
    fi
}

# Function to check if directory exists
check_dir() {
    if [ -d "$1" ]; then
        echo -e "${GREEN}✓${NC} $1/"
    else
        echo -e "${RED}✗${NC} $1/ - MISSING"
        ((ERRORS++))
    fi
}

echo "📁 Checking Project Structure..."
echo ""

# Check main directories
check_dir "src"
check_dir "src/app"
check_dir "src/components"
check_dir "src/lib"
check_dir "src/types"
check_dir "content"
check_dir "content/posts"
check_dir "public"

echo ""
echo "📄 Checking Configuration Files..."
echo ""

# Check config files
check_file "package.json"
check_file "tsconfig.json"
check_file "tailwind.config.ts"
check_file "next.config.js"
check_file "jest.config.js"
check_file "jest.setup.js"
check_file "postcss.config.js"
check_file ".eslintrc.json"
check_file ".gitignore"
check_file "mdx-components.tsx"

echo ""
echo "🎨 Checking Core Components..."
echo ""

# Check components
check_file "src/components/GlassCard.tsx"
check_file "src/components/GlassButton.tsx"
check_file "src/components/Header.tsx"
check_file "src/components/Footer.tsx"
check_file "src/components/PageLayout.tsx"
check_file "src/components/PostCard.tsx"
check_file "src/components/MobileMenu.tsx"
check_file "src/components/AnimatedBackground.tsx"
check_file "src/components/ScrollReveal.tsx"
check_file "src/components/index.ts"

echo ""
echo "🧪 Checking Test Files..."
echo ""

# Check tests
check_dir "src/components/__tests__"
check_file "src/components/__tests__/GlassCard.test.tsx"
check_file "src/components/__tests__/GlassButton.test.tsx"
check_file "src/components/__tests__/Header.test.tsx"
check_file "src/components/__tests__/Footer.test.tsx"
check_file "src/components/__tests__/PageLayout.test.tsx"
check_file "src/components/__tests__/PostCard.test.tsx"
check_file "src/components/__tests__/MobileMenu.test.tsx"

echo ""
echo "📝 Checking Pages..."
echo ""

# Check pages
check_file "src/app/layout.tsx"
check_file "src/app/page.tsx"
check_file "src/app/loading.tsx"
check_file "src/app/not-found.tsx"
check_file "src/app/globals.css"
check_file "src/app/blog/page.tsx"
check_file "src/app/blog/[slug]/page.tsx"
check_file "src/app/about/page.tsx"

echo ""
echo "📚 Checking Documentation..."
echo ""

# Check documentation
check_file "README.md"
check_file "QUICKSTART.md"
check_file "IMPLEMENTATION.md"
check_file "PROJECT_SUMMARY.md"
check_file "CHANGELOG.md"

echo ""
echo "📖 Checking Sample Blog Posts..."
echo ""

# Check sample posts
check_file "content/posts/getting-started-nextjs.mdx"
check_file "content/posts/liquid-glass-design.mdx"
check_file "content/posts/framer-motion-guide.mdx"

echo ""
echo "🔧 Checking Utilities..."
echo ""

# Check utilities
check_file "src/lib/blog.ts"
check_file "src/types/index.ts"

echo ""
echo "═══════════════════════════════════════════════════"
echo ""

if [ $ERRORS -eq 0 ]; then
    echo -e "${GREEN}✅ Setup Verification Complete!${NC}"
    echo ""
    echo "All files and directories are in place."
    echo ""
    echo "Next steps:"
    echo "  1. Install dependencies: npm install"
    echo "  2. Start development server: npm run dev"
    echo "  3. Run tests: npm test"
    echo ""
    echo "Visit http://localhost:3000 after starting the server."
else
    echo -e "${RED}❌ Setup Verification Failed!${NC}"
    echo ""
    echo -e "${RED}Found $ERRORS missing files or directories.${NC}"
    echo ""
    echo "Please ensure all files are properly created."
fi

echo ""
echo "═══════════════════════════════════════════════════"

exit $ERRORS

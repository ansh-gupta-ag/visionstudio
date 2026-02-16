#!/bin/bash

# Vision Studio - Quick Deployment Script
# This script helps you deploy your website quickly

echo "🚀 Vision Studio Deployment Helper"
echo "=================================="
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo "✅ Dependencies installed"
    echo ""
fi

# Run type check
echo "🔍 Running type check..."
npm run typecheck
if [ $? -ne 0 ]; then
    echo "❌ Type check failed. Please fix errors before deploying."
    exit 1
fi
echo "✅ Type check passed"
echo ""

# Run build
echo "🔨 Building for production..."
npm run build
if [ $? -ne 0 ]; then
    echo "❌ Build failed. Please fix errors before deploying."
    exit 1
fi
echo "✅ Build successful"
echo ""

# Check if dist folder exists
if [ ! -d "dist" ]; then
    echo "❌ Build folder not found. Build may have failed."
    exit 1
fi

echo "✅ Your website is ready for deployment!"
echo ""
echo "📁 Build output is in the 'dist' folder"
echo ""
echo "Next steps:"
echo "1. For Vercel: Run 'vercel' or 'vercel --prod'"
echo "2. For Netlify: Run 'netlify deploy' or 'netlify deploy --prod'"
echo "3. For manual: Upload contents of 'dist' folder to your server"
echo ""
echo "🎉 Happy deploying!"

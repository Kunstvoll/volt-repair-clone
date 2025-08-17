#!/bin/bash

# Volt Repair Shop - GitHub Pages Deployment Script
echo "🚀 Deploying Volt Repair Shop to GitHub Pages..."

# Check if remote exists
if git remote get-url origin > /dev/null 2>&1; then
    echo "✅ Git remote already configured"
else
    echo "❌ Please add your GitHub remote first:"
    echo "git remote add origin https://github.com/YOUR_USERNAME/volt-repair-clone.git"
    exit 1
fi

# Build and deploy
echo "📦 Building project..."
npm run build

if [ $? -eq 0 ]; then
    echo "🌐 Deploying to GitHub Pages..."
    npm run deploy
    
    if [ $? -eq 0 ]; then
        echo "🎉 Deployment successful!"
        echo "Your site will be live at:"
        echo "https://YOUR_USERNAME.github.io/volt-repair-clone/"
        echo ""
        echo "⏱️ It may take 2-5 minutes for changes to appear."
    else
        echo "❌ Deployment failed. Check the error messages above."
    fi
else
    echo "❌ Build failed. Please fix the errors and try again."
fi

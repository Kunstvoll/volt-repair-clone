# GitHub Repository Setup Instructions

## Step 1: Create Repository on GitHub

1. Go to https://github.com
2. Click the "+" icon → "New repository"
3. Repository name: `volt-repair-clone`
4. Description: `Professional device repair website - Volt Repair Shop clone`
5. Make it **Public**
6. **DO NOT** check "Add a README file" (we already have one)
7. Click "Create repository"

## Step 2: Connect Local Repository to GitHub

Replace `YOUR_USERNAME` with your actual GitHub username:

```bash
# Navigate to project directory
cd volt-repair-clone

# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/volt-repair-clone.git

# Push code to GitHub
git branch -M main
git push -u origin main
```

## Step 3: Deploy to GitHub Pages

After pushing your code:

```bash
# Deploy to GitHub Pages
npm run deploy
```

## Step 4: Configure GitHub Pages (via GitHub website)

1. Go to your repository on GitHub
2. Click "Settings" tab
3. Scroll down to "Pages" in the left sidebar
4. Under "Source", select "Deploy from a branch"
5. Branch: `gh-pages`
6. Folder: `/ (root)`
7. Click "Save"

## Step 5: Access Your Live Site

Your site will be available at:
```
https://YOUR_USERNAME.github.io/volt-repair-clone/
```

## Troubleshooting

If you encounter issues:

1. **Build fails**: Run `npm run build` locally first
2. **Pages not loading**: Check that GitHub Pages is configured to use `gh-pages` branch
3. **Assets not loading**: Verify the `base` path in `vite.config.js` matches your repository name

## Future Updates

To update the live site after making changes:

```bash
# Make your changes
git add .
git commit -m "Your update message"
git push origin main

# Deploy updated version
npm run deploy
```

The deployment usually takes 2-5 minutes to be live.

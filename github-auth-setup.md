# GitHub Personal Access Token Setup

## Why Do I Need This?
GitHub requires Personal Access Tokens (PAT) instead of passwords for Git operations since August 2021.

## Step-by-Step Token Creation

### 1. Create Personal Access Token
1. Go to https://github.com/settings/tokens
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. **Note**: "Volt Repair Clone Deployment"
4. **Expiration**: Choose your preference (30 days recommended for security)
5. **Select scopes**:
   - ✅ `repo` (Full control of private repositories)
   - ✅ `workflow` (Update GitHub Action workflows)
6. Click **"Generate token"**
7. **⚠️ COPY THE TOKEN IMMEDIATELY** (you won't see it again!)

### 2. Authenticate with Git

#### Method 1: Using Git Credential Manager (Recommended)
```bash
# Push your code (will prompt for credentials)
git push -u origin main

# When prompted, enter:
# Username: kunstvoll
# Password: [PASTE YOUR TOKEN HERE - NOT YOUR GITHUB PASSWORD]
```

#### Method 2: Using Token in Remote URL
```bash
# Replace YOUR_TOKEN with your actual token
git remote set-url origin https://YOUR_TOKEN@github.com/kunstvoll/volt-repair-clone.git
git push -u origin main
```

### 3. For macOS Users (Store Credentials)
```bash
# Store credentials in macOS Keychain
git config --global credential.helper osxkeychain
```

### 4. Deploy to GitHub Pages
```bash
npm run deploy
```

## Security Best Practices
- ✅ Use tokens with minimal required permissions
- ✅ Set expiration dates on tokens
- ✅ Never share tokens in code or public places
- ✅ Delete unused tokens

## Troubleshooting

### "Authentication failed" error:
- Verify your token has `repo` permissions
- Make sure you're using the token as password, not your GitHub password
- Check if token has expired

### "Permission denied" error:
- Ensure the repository exists on GitHub
- Verify you have write access to the repository
- Check repository name matches exactly

### Token not working:
- Generate a new token with correct permissions
- Clear git credentials: `git credential-manager delete https://github.com`

## Alternative: GitHub CLI (Advanced)
```bash
# Install GitHub CLI and authenticate
brew install gh
gh auth login
```

Then use normal git commands - authentication will be handled automatically.

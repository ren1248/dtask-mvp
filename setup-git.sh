#!/bin/bash

echo "🚀 Setting up Git repository for DeTask..."

# Check if git is configured
if [ -z "$(git config user.name)" ] || [ -z "$(git config user.email)" ]; then
    echo "⚠️  Git user identity not configured."
    echo "Please run these commands with your information:"
    echo ""
    echo "git config --global user.name \"Your Name\""
    echo "git config --global user.email \"your.email@example.com\""
    echo ""
    echo "Or for this repository only:"
    echo "git config user.name \"Your Name\""
    echo "git config user.email \"your.email@example.com\""
    echo ""
    read -p "Press Enter after configuring git..."
fi

# Add all files
echo "📁 Adding files to git..."
git add .

# Create initial commit
echo "💾 Creating initial commit..."
git commit -m "feat: initial commit - DeTask decentralized gig economy platform

- Smart contract for task management with reputation system
- Express.js backend with local storage and API endpoints  
- Modern frontend with Vite and responsive design
- Comprehensive documentation and deployment guides
- Sepolia testnet integration
- Task creation, completion, and reputation tracking
- Professional UI with wallet connection and real-time updates"

echo "✅ Repository setup complete!"
echo ""
echo "🌐 To push to GitHub:"
echo "1. Create a new repository on GitHub"
echo "2. Run: git remote add origin https://github.com/YOUR_USERNAME/dtask-mvp.git"
echo "3. Run: git push -u origin master"
echo ""
echo "📚 Your project is now ready for GitHub!"

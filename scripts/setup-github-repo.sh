#!/bin/bash
# GitHub Repository Setup Helper

echo "🚀 GitHub Repository Setup for OpenClaw Africa Hub"
echo "=================================================="

# Check prerequisites
echo ""
echo "🔍 Checking prerequisites..."
if ! command -v git &> /dev/null; then
    echo "❌ Git not installed. Please install git first."
    exit 1
fi
echo "✅ Git installed: $(git --version)"

if ! command -v node &> /dev/null; then
    echo "❌ Node.js not installed. Please install Node.js 18+."
    exit 1
fi
echo "✅ Node.js installed: $(node --version)"

if ! command -v npm &> /dev/null; then
    echo "❌ npm not installed. Please install npm."
    exit 1
fi
echo "✅ npm installed: $(npm --version)"

# Check if we're in the right directory
WORKSPACE="/home/hamede/.openclaw/workspace"
if [ "$(pwd)" != "$WORKSPACE" ]; then
    echo ""
    echo "📁 Changing to workspace directory..."
    cd "$WORKSPACE" || { echo "❌ Failed to change directory"; exit 1; }
    echo "✅ Now in: $(pwd)"
fi

echo ""
echo "📋 Available Setup Options:"
echo "==========================="
echo ""
echo "1. Initialize local repository only"
echo "2. Create GitHub repository (requires GitHub credentials)"
echo "3. Push existing work to GitHub"
echo "4. Set up complete project structure"
echo "5. Show current workspace status"
echo ""
echo "0. Exit"
echo ""

read -p "Select option (0-5): " option

case $option in
    1)
        echo ""
        echo "🔄 Initializing local repository..."
        REPO_NAME="openclaw-africa-hub"
        
        if [ -d "$REPO_NAME" ]; then
            echo "❌ Directory $REPO_NAME already exists."
            read -p "Overwrite? (y/n): " overwrite
            if [[ $overwrite =~ ^[Yy]$ ]]; then
                rm -rf "$REPO_NAME"
            else
                echo "Aborting."
                exit 1
            fi
        fi
        
        mkdir "$REPO_NAME"
        cd "$REPO_NAME" || exit 1
        
        git init
        echo "# OpenClaw Africa Hub" > README.md
        echo "Central repository for OpenClaw Africa communication and website project." >> README.md
        echo "" >> README.md
        echo "## Project Status" >> README.md
        echo "🚧 Under construction" >> README.md
        
        # Create .gitignore
        cat > .gitignore << 'EOF'
# Dependencies
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Environment variables
.env
.env.local
.env.production
.env.development

# Secrets
*.pem
*.key
*.crt

# Logs
logs
*.log

# Runtime data
tmp/
temp/

# Coverage
coverage/
.nyc_output

# Build outputs
dist/
build/
.next/
out/

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Test outputs
test-results/
EOF
        
        echo "✅ Local repository initialized: $REPO_NAME"
        echo "📁 Location: $(pwd)"
        echo "📄 Files created: README.md, .gitignore"
        ;;
    
    2)
        echo ""
        echo "🌐 GitHub Repository Creation"
        echo "============================"
        echo ""
        echo "This requires GitHub credentials."
        echo ""
        echo "Options:"
        echo "A. Create via GitHub CLI (if installed)"
        echo "B. Create via GitHub web interface"
        echo "C. Use git commands manually"
        echo ""
        
        read -p "Select method (A/B/C): " method
        
        case $method in
            A|a)
                if ! command -v gh &> /dev/null; then
                    echo "❌ GitHub CLI not installed."
                    echo "Install with: sudo apt install gh (Linux) or brew install gh (macOS)"
                    exit 1
                fi
                
                read -p "Repository name [openclaw-africa-hub]: " repo_name
                repo_name=${repo_name:-openclaw-africa-hub}
                
                read -p "Description [OpenClaw Africa Communication Hub]: " description
                description=${description:-OpenClaw Africa Communication Hub}
                
                read -p "Visibility (public/private) [private]: " visibility
                visibility=${visibility:-private}
                
                echo "Creating repository: $repo_name"
                gh repo create "$repo_name" --description "$description" --"$visibility"
                
                if [ $? -eq 0 ]; then
                    echo "✅ GitHub repository created: https://github.com/$(gh api user | jq -r '.login')/$repo_name"
                else
                    echo "❌ Failed to create repository."
                fi
                ;;
            
            B|b)
                echo ""
                echo "📋 Manual GitHub Creation Steps:"
                echo "1. Go to: https://github.com/new"
                echo "2. Repository name: openclaw-africa-hub"
                echo "3. Description: OpenClaw Africa Communication Hub"
                echo "4. Visibility: Private (recommended)"
                echo "5. Initialize with: README, .gitignore (Node), license (MIT)"
                echo "6. Click 'Create repository'"
                echo "7. Copy the repository URL"
                echo ""
                echo "After creation, run option 3 to push existing work."
                ;;
            
            C|c)
                echo ""
                echo "🔧 Manual Git Commands:"
                echo ""
                echo "First, create repository on GitHub.com"
                echo "Then run:"
                echo ""
                echo "git remote add origin https://github.com/username/openclaw-africa-hub.git"
                echo "git branch -M main"
                echo "git push -u origin main"
                echo ""
                ;;
            
            *)
                echo "❌ Invalid option."
                ;;
        esac
        ;;
    
    3)
        echo ""
        echo "📤 Pushing Existing Work to GitHub"
        echo "=================================="
        
        if [ ! -d "openclaw-africa-hub" ]; then
            echo "❌ Repository directory not found."
            echo "Run option 1 first to initialize local repository."
            exit 1
        fi
        
        cd "openclaw-africa-hub" || exit 1
        
        # Copy important files from workspace
        echo "📁 Copying existing work..."
        
        # Create directory structure
        mkdir -p docs scripts config templates
        
        # Copy documentation
        cp ../github-setup-plan.md docs/
        cp ../africa-communication-strategy.md docs/
        cp ../communication-options.md docs/
        
        # Copy SMS system
        cp ../sms-test.js scripts/
        cp ../setup-sms-system.sh scripts/
        cp ../.sms-config.json config/
        
        # Copy email templates (for future)
        cp ../email-templates.js templates/
        cp ../test-email-templates.js templates/
        
        # Copy QR codes if they exist
        if [ -d "../qr-codes" ]; then
            mkdir -p templates/qr-codes
            cp -r ../qr-codes/* templates/qr-codes/ 2>/dev/null || true
        fi
        
        # Add and commit
        git add .
        git commit -m "feat: initial commit - Africa communication system"
        
        echo "✅ Work staged for commit."
        echo ""
        echo "📤 To push to GitHub:"
        echo "1. Add remote: git remote add origin https://github.com/username/openclaw-africa-hub.git"
        echo "2. Push: git push -u origin main"
        echo ""
        echo "📋 Current status:"
        git status
        ;;
    
    4)
        echo ""
        echo "🏗️ Setting Up Complete Project Structure"
        echo "========================================"
        
        # Run all setup steps
        echo "1. Initializing repository..."
        bash "$0" 1
        
        echo ""
        echo "2. Copying existing work..."
        bash "$0" 3
        
        echo ""
        echo "✅ Complete structure ready."
        echo "Next: Create GitHub repository and push."
        ;;
    
    5)
        echo ""
        echo "📊 Current Workspace Status"
        echo "==========================="
        echo ""
        echo "Workspace: $(pwd)"
        echo ""
        echo "📁 Important files:"
        echo "------------------"
        ls -la *.js *.sh *.md 2>/dev/null | grep -E "\.(js|sh|md)$" || echo "No matching files"
        echo ""
        echo "📁 Directories:"
        echo "--------------"
        ls -la | grep ^d
        echo ""
        echo "🔧 Git status:"
        echo "-------------"
        if [ -d ".git" ]; then
            git status --short
        else
            echo "Not a git repository"
        fi
        ;;
    
    0)
        echo "Exiting."
        exit 0
        ;;
    
    *)
        echo "❌ Invalid option."
        exit 1
        ;;
esac

echo ""
echo "🎯 Next Steps:"
echo "=============="
echo "1. Review github-setup-plan.md for complete strategy"
echo "2. Decide on repository name and visibility"
echo "3. Set up team access on GitHub"
echo "4. Begin website development (Next.js + Google Sheets)"
echo ""
echo "🦞 Let's build a solid foundation!"
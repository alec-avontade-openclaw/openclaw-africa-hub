#!/bin/bash
# Setup Africa SMS Communication System

echo "🚀 Setting up Africa SMS Communication System"
echo "============================================"

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js 16+"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"

# Check npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm not found. Please install npm"
    exit 1
fi

echo "✅ npm version: $(npm --version)"

# Create workspace directory
WORKSPACE="/home/hamede/.openclaw/workspace"
cd "$WORKSPACE"

echo ""
echo "📦 Installing dependencies..."
echo "============================"

# Install dependencies
npm install africastalking qrcode express --save

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Check if sms-test.js exists
if [ ! -f "sms-test.js" ]; then
    echo "❌ sms-test.js not found. Creating from template..."
    # The file should already be created, but just in case
    echo "Please ensure sms-test.js exists in the workspace"
    exit 1
fi

echo ""
echo "🔧 Configuration Setup"
echo "====================="

# Check config file
CONFIG_FILE=".sms-config.json"
if [ -f "$CONFIG_FILE" ]; then
    echo "✅ Config file exists: $CONFIG_FILE"
    echo ""
    echo "Current configuration:"
    echo "---------------------"
    node -e "const config = require('./$CONFIG_FILE'); console.log(JSON.stringify(config, null, 2));" 2>/dev/null || echo "Could not parse config"
else
    echo "❌ Config file not found. Template should be created when sms-test.js runs."
    echo "Run: node sms-test.js --help"
fi

echo ""
echo "🚀 Quick Start Guide"
echo "==================="
echo ""
echo "1. SIGN UP FOR AFRICA'S TALKING:"
echo "   Go to: https://africastalking.com"
echo "   Create account"
echo "   Get:"
echo "     • API Key"
echo "     • Username"
echo "     • Virtual number (SA number)"
echo ""
echo "2. UPDATE CONFIGURATION:"
echo "   Edit: $WORKSPACE/$CONFIG_FILE"
echo "   Add your credentials"
echo ""
echo "3. TEST SMS SENDING:"
echo "   node sms-test.js --test"
echo ""
echo "4. GENERATE QR CODES:"
echo "   node sms-test.js --qr"
echo ""
echo "5. START WEBHOOK SERVER (optional):"
echo "   node sms-test.js --webhook"
echo ""
echo "📱 Features:"
echo "-----------"
echo "• SMS sending with Telegram links"
echo "• Auto-replies (HI, JOIN, HELP, INFO)"
echo "• QR code generation"
echo "• Webhook for receiving SMS"
echo ""
echo "💰 Cost Estimate:"
echo "----------------"
echo "• SMS sending: ~ZAR 0.15 per message"
echo "• Inbound SMS: Free"
echo "• No monthly fees"
echo ""
echo "🎯 Next Steps:"
echo "-------------"
echo "1. Sign up for Africa's Talking"
echo "2. Update config with credentials"
echo "3. Test with your phone number"
echo "4. Generate QR codes for different purposes"
echo ""
echo "✅ Setup complete! Ready for Africa's Talking credentials."

# Make scripts executable
chmod +x sms-test.js 2>/dev/null

echo ""
echo "📁 Files created:"
echo "----------------"
echo "• sms-test.js          - Main SMS system"
echo "• .sms-config.json     - Configuration (template)"
echo "• setup-sms-system.sh  - This setup script"
echo "• qr-codes/            - QR codes will be generated here"
echo ""
echo "🦞 Let's build the 'Toyota' of African communication!"
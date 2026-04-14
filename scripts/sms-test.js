#!/usr/bin/env node
/**
 * SMS Test System for Africa's Talking
 * Test sending and receiving SMS with Telegram integration
 */

const fs = require('fs')
const path = require('path')
const express = require('express') // For webhook if needed

console.log('📱 Africa SMS Communication System')
console.log('==================================\n')

// Configuration
const CONFIG_TEMPLATE = {
  provider: 'africastalking',
  credentials: {
    apiKey: 'YOUR_API_KEY_HERE',
    username: 'YOUR_USERNAME_HERE',
    shortCode: 'YOUR_SHORT_CODE', // Or virtual number
    senderId: 'OpenClaw' // Will appear as sender
  },
  telegram: {
    botLink: 'https://t.me/yourbot',
    welcomeMessage: 'Welcome! Click the link above to join Telegram for file sharing and rich features.'
  },
  autoReplies: {
    'HI': 'Hello! For file sharing and rich features, join our Telegram: {telegramLink}',
    'JOIN': 'Welcome! Join our Telegram here: {telegramLink}',
    'HELP': 'Need help? Join Telegram for support: {telegramLink}',
    'INFO': 'Get more information on Telegram: {telegramLink}'
  }
}

// Check if config exists
const configPath = path.join(__dirname, '.sms-config.json')
let config = {}

if (fs.existsSync(configPath)) {
  try {
    config = JSON.parse(fs.readFileSync(configPath, 'utf8'))
    console.log('✅ Config file loaded')
  } catch (error) {
    console.log('❌ Config file error:', error.message)
    console.log('Creating template config...')
    fs.writeFileSync(configPath, JSON.stringify(CONFIG_TEMPLATE, null, 2))
    config = CONFIG_TEMPLATE
    console.log('📁 Template config created at:', configPath)
  }
} else {
  console.log('❌ No config file found')
  console.log('Creating template config...')
  fs.writeFileSync(configPath, JSON.stringify(CONFIG_TEMPLATE, null, 2))
  config = CONFIG_TEMPLATE
  console.log('📁 Template config created at:', configPath)
}

// Show current config
console.log('\n🔧 Current Configuration:')
console.log('=======================')
console.log('Provider:', config.provider)
console.log('Username:', config.credentials.username || 'NOT SET')
console.log('API Key:', config.credentials.apiKey ? '***' + config.credentials.apiKey.slice(-4) : 'NOT SET')
console.log('Sender ID:', config.credentials.senderId)
console.log('Telegram Link:', config.telegram.botLink)
console.log('Auto-replies configured:', Object.keys(config.autoReplies).length)

// Test function (when credentials are available)
async function testSending() {
  if (!config.credentials.apiKey || config.credentials.apiKey.includes('YOUR')) {
    console.log('\n❌ Cannot test: API credentials not configured')
    console.log('\n📋 Setup Instructions:')
    console.log('====================')
    console.log('1. Sign up at: https://africastalking.com')
    console.log('2. Get API credentials:')
    console.log('   - API Key')
    console.log('   - Username')
    console.log('   - Virtual number or short code')
    console.log('3. Update config file:', configPath)
    console.log('4. Run: node sms-test.js --test')
    return false
  }

  console.log('\n🚀 Testing SMS sending...')
  
  try {
    // Initialize Africa's Talking
    const africastalking = require('africastalking')({
      apiKey: config.credentials.apiKey,
      username: config.credentials.username
    })
    
    const sms = africastalking.SMS
    
    // Test message
    const testMessage = {
      to: ['+27820000000'], // Replace with test number
      message: `Test from OpenClaw SMS system. Telegram: ${config.telegram.botLink}`,
      from: config.credentials.senderId
    }
    
    console.log('Sending test SMS...')
    console.log('To:', testMessage.to[0])
    console.log('Message:', testMessage.message)
    console.log('From:', testMessage.from)
    
    const response = await sms.send(testMessage)
    console.log('✅ SMS sent successfully!')
    console.log('Response:', JSON.stringify(response, null, 2))
    
    return true
  } catch (error) {
    console.log('❌ SMS sending failed:', error.message)
    console.log('\n🔧 Troubleshooting:')
    console.log('1. Check API credentials')
    console.log('2. Ensure account has credits')
    console.log('3. Verify number format (E.164: +2782...)')
    console.log('4. Check Africa\'s Talking dashboard')
    return false
  }
}

// Auto-reply logic
function getAutoReply(message) {
  const upperMessage = message.toUpperCase().trim()
  
  // Check for exact matches
  if (config.autoReplies[upperMessage]) {
    return config.autoReplies[upperMessage].replace('{telegramLink}', config.telegram.botLink)
  }
  
  // Check for keywords
  const keywords = {
    'HELP': config.autoReplies.HELP,
    'JOIN': config.autoReplies.JOIN,
    'INFO': config.autoReplies.INFO
  }
  
  for (const [keyword, reply] of Object.entries(keywords)) {
    if (upperMessage.includes(keyword)) {
      return reply.replace('{telegramLink}', config.telegram.botLink)
    }
  }
  
  // Default reply
  return `Thanks for your message! For better support, join our Telegram: ${config.telegram.botLink}`
}

// Webhook server for receiving SMS
function startWebhookServer() {
  if (!config.credentials.apiKey || config.credentials.apiKey.includes('YOUR')) {
    console.log('\n❌ Cannot start webhook: API credentials not configured')
    return
  }
  
  const app = express()
  app.use(express.json())
  app.use(express.urlencoded({ extended: true }))
  
  // Webhook endpoint for Africa's Talking
  app.post('/webhook/sms', (req, res) => {
    console.log('\n📱 Incoming SMS Webhook:')
    console.log('From:', req.body.from)
    console.log('Message:', req.body.text)
    console.log('Timestamp:', req.body.date)
    
    // Send auto-reply
    const replyMessage = getAutoReply(req.body.text)
    
    console.log('Auto-reply:', replyMessage)
    
    // Here you would send the reply via Africa's Talking API
    // For now, just log it
    
    res.status(200).send('OK')
  })
  
  const port = 3000
  app.listen(port, () => {
    console.log(`\n🌐 Webhook server listening on port ${port}`)
    console.log(`📞 SMS webhook URL: http://your-server.com:${port}/webhook/sms`)
    console.log('\n⚠️  Note: You need to configure this URL in Africa\'s Talking dashboard')
  })
}

// QR code generator
function generateQRCodes() {
  console.log('\n🎨 QR Code Generation')
  console.log('===================')
  
  const qr = require('qrcode')
  const qrCodesDir = path.join(__dirname, 'qr-codes')
  
  if (!fs.existsSync(qrCodesDir)) {
    fs.mkdirSync(qrCodesDir, { recursive: true })
  }
  
  const qrTypes = [
    {
      name: 'support',
      url: `${config.telegram.botLink}?start=support`,
      filename: 'support-qr.png'
    },
    {
      name: 'sales',
      url: `${config.telegram.botLink}?start=sales`,
      filename: 'sales-qr.png'
    },
    {
      name: 'technical',
      url: `${config.telegram.botLink}?start=technical`,
      filename: 'technical-qr.png'
    },
    {
      name: 'general',
      url: config.telegram.botLink,
      filename: 'general-qr.png'
    }
  ]
  
  console.log('Generating QR codes for Telegram...')
  
  qrTypes.forEach(async (type) => {
    try {
      const filepath = path.join(qrCodesDir, type.filename)
      await qr.toFile(filepath, type.url, {
        width: 300,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      })
      console.log(`✅ ${type.name}: ${filepath}`)
    } catch (error) {
      console.log(`❌ Failed to generate ${type.name} QR:`, error.message)
    }
  })
  
  console.log('\n📁 QR codes saved to:', qrCodesDir)
  console.log('\n💡 Usage:')
  console.log('- Print for office reception')
  console.log('- Add to website')
  console.log('- Include in email signatures')
  console.log('- Display on presentation slides')
}

// Main function
async function main() {
  const args = process.argv.slice(2)
  
  if (args.includes('--test') || args.includes('-t')) {
    await testSending()
  } else if (args.includes('--webhook') || args.includes('-w')) {
    startWebhookServer()
  } else if (args.includes('--qr') || args.includes('-q')) {
    generateQRCodes()
  } else if (args.includes('--config') || args.includes('-c')) {
    console.log('\n📁 Config file location:', configPath)
    console.log('\nCurrent config:')
    console.log(JSON.stringify(config, null, 2))
  } else if (args.includes('--help') || args.includes('-h')) {
    showHelp()
  } else {
    showHelp()
  }
}

function showHelp() {
  console.log('\n📱 Africa SMS Communication System')
  console.log('==================================')
  console.log('\nUsage:')
  console.log('  node sms-test.js [options]')
  console.log('\nOptions:')
  console.log('  --test, -t     Test SMS sending (needs credentials)')
  console.log('  --webhook, -w  Start webhook server for receiving SMS')
  console.log('  --qr, -q       Generate QR codes for Telegram')
  console.log('  --config, -c   Show current configuration')
  console.log('  --help, -h     Show this help')
  console.log('\nSetup:')
  console.log('  1. Sign up at: https://africastalking.com')
  console.log('  2. Get API credentials')
  console.log('  3. Update config file:', configPath)
  console.log('  4. Test with: node sms-test.js --test')
  console.log('\nFeatures:')
  console.log('  • SMS sending with Telegram links')
  console.log('  • Auto-replies based on keywords')
  console.log('  • QR code generation')
  console.log('  • Webhook for receiving SMS')
  console.log('\nCost:')
  console.log('  • Africa\'s Talking: ~ZAR 0.15 per SMS')
  console.log('  • Free inbound SMS')
  console.log('  • No monthly fees (pay per use)')
}

// Install required packages if missing
function checkDependencies() {
  const dependencies = ['africastalking', 'qrcode', 'express']
  const missing = []
  
  dependencies.forEach(dep => {
    try {
      require.resolve(dep)
    } catch {
      missing.push(dep)
    }
  })
  
  if (missing.length > 0) {
    console.log('\n📦 Missing dependencies:', missing.join(', '))
    console.log('Install with:')
    console.log('  npm install', missing.join(' '))
    console.log('\nOr install all:')
    console.log('  npm install africastalking qrcode express')
    return false
  }
  
  return true
}

// Run main
if (require.main === module) {
  const depsOk = checkDependencies()
  if (depsOk) {
    main().catch(console.error)
  }
}

module.exports = {
  testSending,
  getAutoReply,
  generateQRCodes,
  config
}
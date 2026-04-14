#!/usr/bin/env node
/**
 * Test Email Templates
 * Shows what emails will look like without actually sending
 */

const EmailTemplates = require('./email-templates.js')
const fs = require('fs')
const path = require('path')

console.log('📧 Testing Email Templates')
console.log('==========================\n')

// Create output directory
const outputDir = path.join(__dirname, 'email-templates-output')
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true })
}

// Test 1: Notification template
console.log('1. Testing Notification Template...')
const notification = EmailTemplates.notification({
  title: 'OpenClaw System Update',
  message: 'Your OpenClaw system has been successfully updated to version 2026.4.12.\n\nNew features include:\n• Improved token monitoring\n• Enhanced email integration\n• Better session management',
  actionUrl: 'http://localhost:18789/',
  actionText: 'Open Dashboard'
})

fs.writeFileSync(
  path.join(outputDir, 'notification.html'),
  notification.html
)
fs.writeFileSync(
  path.join(outputDir, 'notification.txt'),
  notification.text
)
console.log('✅ Saved: notification.html, notification.txt')

// Test 2: Assessment Results template
console.log('\n2. Testing Assessment Results Template...')
const assessment = EmailTemplates.assessmentResults({
  title: 'AI Readiness Assessment',
  score: 78,
  level: 'Ready for Implementation',
  summary: 'You have a solid foundation in AI concepts with room for growth in practical implementation. Your organization shows strong alignment between business goals and AI strategy.',
  recommendations: [
    'Develop comprehensive AI strategy aligned with business goals',
    'Consider custom AI solutions for competitive advantage',
    'Implement AI across multiple business functions',
    'Build in-house AI expertise or partner with specialists'
  ],
  actions: [
    'Complete 2 practical AI projects in the next month',
    'Join the AI QuickCheck community forum',
    'Schedule a follow-up assessment in 30 days'
  ]
})

fs.writeFileSync(
  path.join(outputDir, 'assessment.html'),
  assessment.html
)
fs.writeFileSync(
  path.join(outputDir, 'assessment.txt'),
  assessment.text
)
console.log('✅ Saved: assessment.html, assessment.txt')

// Test 3: Heartbeat Report template
console.log('\n3. Testing Heartbeat Report Template...')
const heartbeat = EmailTemplates.heartbeatReport({
  timestamp: new Date().toLocaleString(),
  checks: [
    { name: 'Telegram Channel', status: 'healthy', details: 'Messages sending successfully' },
    { name: 'Gateway Service', status: 'running', details: 'Port 18789 listening' },
    { name: 'Token Usage', status: 'healthy', details: '23k/128k tokens (18%)' },
    { name: 'Email Service', status: 'configured', details: 'Ready for app password' }
  ],
  issues: [
    'Email service requires app password configuration',
    'Gateway needs to be started as service'
  ]
})

fs.writeFileSync(
  path.join(outputDir, 'heartbeat.html'),
  heartbeat.html
)
fs.writeFileSync(
  path.join(outputDir, 'heartbeat.txt'),
  heartbeat.text
)
console.log('✅ Saved: heartbeat.html, heartbeat.txt')

// Test 4: Error Alert template
console.log('\n4. Testing Error Alert Template...')
const errorAlert = EmailTemplates.errorAlert({
  error: 'Context overflow detected in Telegram session',
  context: 'Telegram session exceeded 80% token usage, may cause context reset',
  severity: 'medium'
})

fs.writeFileSync(
  path.join(outputDir, 'error-alert.html'),
  errorAlert.html
)
fs.writeFileSync(
  path.join(outputDir, 'error-alert.txt'),
  errorAlert.text
)
console.log('✅ Saved: error-alert.html, error-alert.txt')

// Show preview
console.log('\n📋 Template Preview:')
console.log('===================')
console.log(`1. Notification:    ${notification.subject}`)
console.log(`2. Assessment:      ${assessment.subject}`)
console.log(`3. Heartbeat:       ${heartbeat.subject}`)
console.log(`4. Error Alert:     ${errorAlert.subject}`)

console.log('\n📁 Output saved to:', outputDir)
console.log('\n🔧 To use with email-service.js:')
console.log('================================')
console.log(`
const EmailTemplates = require('./email-templates.js')
const EmailService = require('./email-service.js')

// Example: Send assessment results
const templates = EmailTemplates.assessmentResults(assessmentData)
await EmailService.sendEmail({
  to: 'user@example.com',
  subject: templates.subject,
  text: templates.text,
  html: templates.html
})
`)

console.log('\n🚀 Ready for email integration!')
console.log('Next: Configure app password and test actual sending.')
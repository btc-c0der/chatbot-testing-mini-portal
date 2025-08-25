import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const { message, testType } = await request.json()
  
  const delay = testType === 'Performance' ? 100 : 1000
  await new Promise(resolve => setTimeout(resolve, delay))
  
  const responses: Record<string, string> = {
    'hello': 'Hi there! How can I help you?',
    'pricing': 'Our pricing starts at $10/month',
    'hours': 'We are open 24/7',
    '': 'Please provide a message',
    'alice': 'Your name is Alice',
    'book it': 'What would you like me to book?',
    '/help': 'Available commands: /help, /reset, /status'
  }
  
  const lowerMessage = message.toLowerCase()
  const response = responses[lowerMessage] || `Bot response to: "${message}"`
  
  return NextResponse.json({ 
    message: response,
    timestamp: new Date().toISOString(),
    responseTime: delay
  })
}
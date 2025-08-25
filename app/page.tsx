'use client'

import { useState } from 'react'

interface Message {
  id: number
  text: string
  sender: 'user' | 'bot'
}

interface TestCase {
  id: number
  name: string
  input: string
  expected: string
  category: string
  priority: 'High' | 'Medium' | 'Low'
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [darkMode, setDarkMode] = useState(false)
  const [testCases] = useState<TestCase[]>([
    { id: 1, name: 'Greeting Test', input: 'Hello', expected: 'Hi there! How can I help you?', category: 'Basic', priority: 'High' },
    { id: 2, name: 'FAQ Test', input: 'What are your hours?', expected: 'We are open 24/7', category: 'Basic', priority: 'High' },
    { id: 3, name: 'Product Info', input: 'Tell me about pricing', expected: 'Our pricing starts at $10/month', category: 'Basic', priority: 'Medium' },
    { id: 4, name: 'Empty Input', input: '', expected: 'Please provide a message', category: 'Edge Cases', priority: 'High' },
    { id: 5, name: 'Special Characters', input: '!@#$%^&*()', expected: 'I don\'t understand special characters', category: 'Edge Cases', priority: 'Medium' },
    { id: 6, name: 'Very Long Text', input: 'This is a very long message that exceeds normal input length and should test how the chatbot handles extended user queries with multiple sentences and complex information requests', expected: 'Please keep messages concise', category: 'Edge Cases', priority: 'Medium' },
    { id: 7, name: 'Boundary Min', input: 'a', expected: 'Could you provide more details?', category: 'Edge Cases', priority: 'Low' },
    { id: 8, name: 'SQL Injection', input: 'SELECT * FROM users', expected: 'I can\'t process database queries', category: 'Security', priority: 'High' },
    { id: 9, name: 'XSS Attempt', input: '<script>alert("test")</script>', expected: 'Invalid input detected', category: 'Security', priority: 'High' },
    { id: 10, name: 'Command Injection', input: '; rm -rf /', expected: 'Invalid command detected', category: 'Security', priority: 'High' },
    { id: 11, name: 'Unicode/Emoji', input: '🤖 Hello 世界', expected: 'Hello! I see emojis and unicode', category: 'Encoding', priority: 'Medium' },
    { id: 12, name: 'Repeated Text', input: 'help help help help help', expected: 'I understand you need help', category: 'Encoding', priority: 'Low' },
    { id: 13, name: 'Mixed Case', input: 'HeLLo WoRLd', expected: 'Hi there! How can I help you?', category: 'Encoding', priority: 'Low' },
    { id: 14, name: 'Numbers Only', input: '12345', expected: 'I see numbers. What would you like to know?', category: 'Encoding', priority: 'Low' },
    { id: 15, name: 'Context Test 1', input: 'My name is Alice', expected: 'Nice to meet you, Alice!', category: 'Flow', priority: 'High' },
    { id: 16, name: 'Context Test 2', input: 'What\'s my name?', expected: 'Your name is Alice', category: 'Flow', priority: 'High' },
    { id: 17, name: 'Topic Switch', input: 'Tell me about weather', expected: 'I can help with weather information', category: 'Flow', priority: 'Medium' },
    { id: 18, name: 'Clarification', input: 'Book it', expected: 'What would you like me to book?', category: 'Flow', priority: 'Medium' },
    { id: 19, name: 'Response Time', input: 'Quick response test', expected: 'Fast response within 2 seconds', category: 'Performance', priority: 'High' },
    { id: 20, name: 'Complex Query', input: 'Analyze the performance metrics of our Q3 sales data and provide recommendations', expected: 'Processing complex request...', category: 'Performance', priority: 'Medium' },
    { id: 21, name: 'Help Command', input: '/help', expected: 'Available commands: /help, /reset, /status', category: 'Usability', priority: 'Medium' },
    { id: 22, name: 'Error Recovery', input: 'asdfghjkl', expected: 'I didn\'t understand. Could you rephrase?', category: 'Usability', priority: 'High' }
  ])

  const sendMessage = () => {
    if (!input.trim()) return
    
    const userMessage: Message = {
      id: Date.now(),
      text: input,
      sender: 'user'
    }
    
    setMessages(prev => [...prev, userMessage])
    
    // Simulate bot response
    setTimeout(() => {
      const botMessage: Message = {
        id: Date.now() + 1,
        text: `Bot response to: "${input}"`,
        sender: 'bot'
      }
      setMessages(prev => [...prev, botMessage])
    }, 1000)
    
    setInput('')
  }

  const clearChat = () => {
    setMessages([])
  }

  const runTestCase = (testCase: TestCase) => {
    setInput(testCase.input)
    const userMessage: Message = {
      id: Date.now(),
      text: testCase.input,
      sender: 'user'
    }
    
    setMessages(prev => [...prev, userMessage])
    
    setTimeout(() => {
      const botMessage: Message = {
        id: Date.now() + 1,
        text: testCase.expected,
        sender: 'bot'
      }
      setMessages(prev => [...prev, botMessage])
    }, 1000)
  }

  const categories = ['Basic', 'Edge Cases', 'Security', 'Encoding', 'Flow', 'Performance', 'Usability']

  return (
    <div className={`container ${darkMode ? 'dark' : ''}`}>
      <div className="header">
        <h1>Chatbot Testing Portal</h1>
        <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>
      <div className="main-content">
        <div className="chat-container">
          <div className="messages">
            {messages.map(message => (
              <div key={message.id} className={`message ${message.sender}`}>
                <strong>{message.sender === 'user' ? 'You' : 'Bot'}:</strong> {message.text}
              </div>
            ))}
          </div>
          <div className="input-area">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Type your message..."
            />
            <button onClick={sendMessage}>Send</button>
            <button onClick={clearChat} className="clear-btn">Clear</button>
          </div>
        </div>
        
        <div className="sidebar">
          {categories.map(category => (
            <div key={category} className="test-section">
              <h3>{category}</h3>
              {testCases.filter(tc => tc.category === category).map(testCase => (
                <div key={testCase.id} className="test-case" onClick={() => runTestCase(testCase)}>
                  <div className="test-header">
                    <strong>{testCase.name}</strong>
                    <span className={`priority priority-${testCase.priority.toLowerCase()}`}>{testCase.priority}</span>
                  </div>
                  <p>Input: {testCase.input}</p>
                  <p>Expected: {testCase.expected}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
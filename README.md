# Chatbot Testing Portal

A comprehensive Vercel web app for QA-driven chatbot testing with full-screen desktop interface, dark mode, and prioritized test scenarios.

## Features

- **Interactive Chat Interface**: Full-screen chat testing environment
- **Categorized Test Cases**: 22 pre-defined test scenarios across 7 categories
- **Priority-Based Testing**: High/Medium/Low priority labels for efficient QA workflows
- **Dark Mode Support**: Toggle between light and dark themes
- **Real-time Metrics**: Test performance tracking and success rates
- **Clear Chat Function**: Reset chat history between test sessions
- **One-click Test Execution**: Automated test case running

## Test Scenarios

### Basic Tests (3 scenarios)
- **Greeting Test** (High Priority): Standard hello interaction
- **FAQ Test** (High Priority): Common question handling
- **Product Info** (Medium Priority): Product information queries

### Edge Cases (4 scenarios)
- **Empty Input** (High Priority): Handling blank messages
- **Special Characters** (Medium Priority): Non-alphanumeric input validation
- **Very Long Text** (Medium Priority): Message length boundary testing
- **Boundary Min** (Low Priority): Single character input handling

### Security Tests (3 scenarios)
- **SQL Injection** (High Priority): Database query injection attempts
- **XSS Attempt** (High Priority): Cross-site scripting prevention
- **Command Injection** (High Priority): System command injection testing

### Encoding Tests (4 scenarios)
- **Unicode/Emoji** (Medium Priority): International character support
- **Repeated Text** (Low Priority): Duplicate content handling
- **Mixed Case** (Low Priority): Case sensitivity testing
- **Numbers Only** (Low Priority): Numeric input processing

### Conversation Flow Tests (4 scenarios)
- **Context Test 1** (High Priority): Context establishment
- **Context Test 2** (High Priority): Context retention validation
- **Topic Switch** (Medium Priority): Conversation topic changes
- **Clarification** (Medium Priority): Ambiguous input handling

### Performance Tests (2 scenarios)
- **Response Time** (High Priority): Speed benchmarking
- **Complex Query** (Medium Priority): Processing intensive requests

### Usability Tests (2 scenarios)
- **Help Command** (Medium Priority): User assistance features
- **Error Recovery** (High Priority): Graceful error handling

## Priority System

- **High Priority** (Red): Critical functionality and security tests
- **Medium Priority** (Yellow): Important features and edge cases
- **Low Priority** (Green): Nice-to-have validations

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy to Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel --prod
```

## Usage

1. **Manual Testing**: Use the chat interface to manually test chatbot responses
2. **Automated Testing**: Click test cases in the sidebar to run predefined scenarios
3. **Priority Testing**: Focus on High priority tests first for critical validation
4. **Dark Mode**: Toggle theme using the moon/sun button in the header
5. **Clear Chat**: Use the red Clear button to reset chat history
6. **Metrics Tracking**: Monitor success rates and response times in real-time

## API Endpoint

The app includes a mock API endpoint at `/api/test` for realistic response simulation:

```typescript
POST /api/test
{
  "message": "Hello",
  "testType": "Basic"
}
```

## Architecture

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: CSS with dark mode support
- **Deployment**: Vercel with automatic builds
- **Testing**: Comprehensive QA scenario coverage

## Contributing

To add new test scenarios:
1. Update the `testCases` array in `app/page.tsx`
2. Add new categories to the `categories` array if needed
3. Include priority level and expected response
4. Update this README with scenario descriptions
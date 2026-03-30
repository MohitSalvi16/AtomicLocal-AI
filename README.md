# Ollama Chat - Local LLM UI

<img width="1886" height="902" alt="image" src="https://github.com/user-attachments/assets/9fd0ab02-a96e-4be2-829c-c1fccd81a340" />


A ChatGPT-style web interface for chatting with locally running LLMs via Ollama. This application works completely offline and does not use any external LLM APIs.

![Tech Stack](https://img.shields.io/badge/React-18-blue) ![Tech Stack](https://img.shields.io/badge/Vite-5-purple) ![Tech Stack](https://img.shields.io/badge/Tailwind-3-cyan) ![Tech Stack](https://img.shields.io/badge/Express-4-green)

## Features

- **ChatGPT-style UI** - Dark mode, message bubbles, smooth scrolling
- **Real-time streaming** - See responses as they're generated token by token
- **Model selector** - Switch between different Ollama models
- **Markdown support** - Render markdown with syntax highlighting for code
- **Copy code blocks** - One-click copy for code snippets
- **Auto-scroll** - Automatically scrolls to new messages (with toggle)
- **Keyboard shortcuts** - Enter to send, Shift+Enter for new line
- **Stop generation** - Cancel responses mid-generation
- **Clear chat** - Start fresh conversations
- **Error handling** - User-friendly error messages

## Prerequisites

1. **Node.js** (v18 or higher recommended)
2. **Ollama** installed and running locally

### Install Ollama

```bash
# macOS
brew install ollama

# Linux
curl -fsSL https://ollama.com/install.sh | sh

# Windows
# Download from https://ollama.com/download
```

### Pull a Model

```bash
# Pull the llama3 model (recommended)
ollama pull llama3

# Or other models
ollama pull mistral
ollama pull codellama
```

### Start Ollama

```bash
ollama serve
```

Ollama should now be running at `http://localhost:11434`

## Project Structure

```
Local-LLM-UI/
├── backend/
│   ├── package.json
│   └── server.js          # Express server with streaming support
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatInput.jsx      # Message input with send/stop
│   │   │   ├── ChatMessage.jsx    # Message bubble with markdown
│   │   │   ├── CodeBlock.jsx      # Syntax highlighting + copy
│   │   │   ├── Header.jsx         # App header with controls
│   │   │   ├── ModelSelector.jsx  # Model dropdown
│   │   │   ├── TypingIndicator.jsx# Animated typing dots
│   │   │   ├── WelcomeScreen.jsx  # Empty state with examples
│   │   │   └── index.js           # Component exports
│   │   ├── hooks/
│   │   │   ├── useChat.js         # Chat state & streaming logic
│   │   │   └── useModels.js       # Model fetching & selection
│   │   ├── App.jsx                # Main app component
│   │   ├── main.jsx               # React entry point
│   │   └── index.css              # Tailwind + custom styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md
```

## Setup & Run Instructions

### 1. Start Ollama

Make sure Ollama is running:

```bash
ollama serve
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Start Backend Server

```bash
npm start
# or for development with auto-reload:
npm run dev
```

The backend will start at `http://localhost:3001`

### 4. Install Frontend Dependencies

Open a new terminal:

```bash
cd frontend
npm install
```

### 5. Start Frontend Development Server

```bash
npm run dev
```

The frontend will start at `http://localhost:5173`

### 6. Open the App

Navigate to `http://localhost:5173` in your browser.

## API Endpoints

### POST /api/chat

Send a chat message and receive a streaming response.

**Request:**
```json
{
  "model": "llama3",
  "messages": [
    { "role": "user", "content": "Hello!" },
    { "role": "assistant", "content": "Hi there!" },
    { "role": "user", "content": "How are you?" }
  ]
}
```

**Response:** Server-Sent Events (SSE) stream

```
data: {"message":{"content":"I"},"done":false}

data: {"message":{"content":"'m"},"done":false}

data: {"message":{"content":" doing"},"done":false}

data: {"message":{"content":" great"},"done":false}

data: {"done":true}

data: [DONE]
```

### GET /api/models

Get available Ollama models.

**Response:**
```json
{
  "models": [
    { "name": "llama3:latest", "size": 4661224676 },
    { "name": "mistral:latest", "size": 4109865159 }
  ]
}
```

### GET /api/health

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "ollama": "connected"
}
```

## Example Ollama Request

Here's how the backend communicates with Ollama:

```javascript
// Request to Ollama API
const response = await fetch('http://localhost:11434/api/chat', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    model: 'llama3',
    messages: [
      { role: 'user', content: 'Hello, how are you?' }
    ],
    stream: true  // Enable streaming
  }),
});

// Process the stream
const reader = response.body.getReader();
const decoder = new TextDecoder();

while (true) {
  const { done, value } = await reader.read();
  if (done) break;

  const chunk = decoder.decode(value);
  // Each line is a JSON object with the next token
  // { "message": { "content": "token" }, "done": false }
  console.log(chunk);
}
```

## Streaming Logic Explained

### Backend (server.js)

1. Receives chat request from frontend
2. Sets up Server-Sent Events (SSE) headers
3. Forwards request to Ollama with `stream: true`
4. Reads Ollama's response stream chunk by chunk
5. Parses each JSON chunk and forwards to frontend as SSE

```javascript
// SSE format
res.write(`data: ${JSON.stringify(parsed)}\n\n`);
```

### Frontend (useChat.js)

1. Creates AbortController for cancellation support
2. Opens fetch request to backend
3. Reads response stream using `response.body.getReader()`
4. Parses SSE messages (lines starting with `data: `)
5. Updates React state with each new token
6. Handles completion and errors gracefully

```javascript
// Parse SSE and update state
const data = line.slice(6); // Remove "data: " prefix
const parsed = JSON.parse(data);
if (parsed.message?.content) {
  accumulatedContent += parsed.message.content;
  setMessages(prev => /* update message content */);
}
```

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Enter` | Send message |
| `Shift + Enter` | New line in message |

## Customization

### Change Ollama URL

Set the `OLLAMA_URL` environment variable:

```bash
OLLAMA_URL=http://192.168.1.100:11434 npm start
```

### Change Backend Port

```bash
PORT=4000 npm start
```

### Modify Theme Colors

Edit `frontend/tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      'chat-bg': '#343541',        // Main background
      'chat-sidebar': '#202123',    // Header background
      'chat-input': '#40414f',      // Input field background
      'chat-border': '#4d4d4f',     // Border color
      'assistant-bubble': '#444654', // Assistant message background
    },
  },
},
```

## Troubleshooting

### "Ollama is not running"

Make sure Ollama is started:
```bash
ollama serve
```

### "Model not found"

Pull the model first:
```bash
ollama pull llama3
```

### CORS Errors

The backend handles CORS. Make sure requests go through the backend (`/api/*`) not directly to Ollama.

### Slow Responses

Try a smaller model:
```bash
ollama pull phi3
```

## Production Build

### Build Frontend

```bash
cd frontend
npm run build
```

The built files will be in `frontend/dist/`.

### Serve in Production

You can serve the built frontend from the Express backend by adding:

```javascript
app.use(express.static('../frontend/dist'));
```

## License

MIT

App Screenshot:



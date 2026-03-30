/**
 * Express Backend for Ollama Chat UI
 *
 * This server acts as a proxy between the React frontend and the local Ollama instance.
 * It handles streaming responses from Ollama and pipes them to the client in real-time.
 */

import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

// Ollama API endpoint (running locally)
const OLLAMA_BASE_URL = process.env.OLLAMA_URL || 'http://localhost:11434';

// Middleware
app.use(cors());
app.use(express.json());

/**
 * GET /api/models
 * Fetches available models from Ollama
 */
app.get('/api/models', async (req, res) => {
  try {
    const response = await fetch(`${OLLAMA_BASE_URL}/api/tags`);

    if (!response.ok) {
      throw new Error(`Ollama responded with status: ${response.status}`);
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching models:', error.message);

    // Check if Ollama is not running
    if (error.cause?.code === 'ECONNREFUSED') {
      return res.status(503).json({
        error: 'Ollama is not running',
        message: 'Please start Ollama with: ollama serve'
      });
    }

    res.status(500).json({
      error: 'Failed to fetch models',
      message: error.message
    });
  }
});

/**
 * POST /api/chat
 * Handles chat requests with streaming responses
 *
 * Request body:
 * {
 *   "model": "llama3",
 *   "messages": [
 *     { "role": "user", "content": "Hello" }
 *   ]
 * }
 *
 * Streaming Logic:
 * 1. We send a request to Ollama with stream: true
 * 2. Ollama returns newline-delimited JSON chunks
 * 3. We pipe each chunk to the client as Server-Sent Events (SSE)
 * 4. Client receives tokens in real-time for smooth typing effect
 */
app.post('/api/chat', async (req, res) => {
  const { model, messages } = req.body;

  // Validate request
  if (!model) {
    return res.status(400).json({ error: 'Model is required' });
  }

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Messages array is required' });
  }

  try {
    // Set headers for Server-Sent Events (SSE)
    // This allows real-time streaming to the client
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no'); // Disable nginx buffering

    // Make request to Ollama with streaming enabled
    const ollamaResponse = await fetch(`${OLLAMA_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        messages,
        stream: true, // Enable streaming for real-time token delivery
      }),
    });

    // Handle Ollama errors
    if (!ollamaResponse.ok) {
      const errorText = await ollamaResponse.text();
      console.error('Ollama error:', errorText);

      // Send error as SSE event
      res.write(`data: ${JSON.stringify({ error: true, message: errorText })}\n\n`);
      res.end();
      return;
    }

    // Get the readable stream from Ollama response
    const reader = ollamaResponse.body.getReader();
    const decoder = new TextDecoder();

    // Process the stream chunk by chunk
    while (true) {
      const { done, value } = await reader.read();

      if (done) {
        // Stream complete - send done event
        res.write('data: [DONE]\n\n');
        res.end();
        break;
      }

      // Decode the chunk (Ollama sends newline-delimited JSON)
      const chunk = decoder.decode(value, { stream: true });

      // Split by newlines in case multiple JSON objects are in one chunk
      const lines = chunk.split('\n').filter(line => line.trim());

      for (const line of lines) {
        try {
          const parsed = JSON.parse(line);

          // Forward the parsed chunk to the client as SSE
          // Each SSE message starts with "data: " and ends with double newline
          res.write(`data: ${JSON.stringify(parsed)}\n\n`);

          // If this is the final message, we're done
          if (parsed.done) {
            res.write('data: [DONE]\n\n');
            res.end();
            return;
          }
        } catch (parseError) {
          // Skip malformed JSON chunks
          console.error('Error parsing chunk:', line);
        }
      }
    }
  } catch (error) {
    console.error('Chat error:', error.message);

    // Check if Ollama is not running
    if (error.cause?.code === 'ECONNREFUSED') {
      res.write(`data: ${JSON.stringify({
        error: true,
        message: 'Ollama is not running. Please start it with: ollama serve'
      })}\n\n`);
    } else {
      res.write(`data: ${JSON.stringify({
        error: true,
        message: error.message || 'An unexpected error occurred'
      })}\n\n`);
    }

    res.end();
  }
});

/**
 * Health check endpoint
 */
app.get('/api/health', async (req, res) => {
  try {
    const response = await fetch(`${OLLAMA_BASE_URL}/api/tags`);

    if (response.ok) {
      res.json({ status: 'ok', ollama: 'connected' });
    } else {
      res.json({ status: 'degraded', ollama: 'error' });
    }
  } catch {
    res.json({ status: 'degraded', ollama: 'disconnected' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════════════════════╗
║           Ollama Chat Backend Started                    ║
╠══════════════════════════════════════════════════════════╣
║  Server running at: http://localhost:${PORT}              ║
║  Ollama endpoint:   ${OLLAMA_BASE_URL}             ║
╠══════════════════════════════════════════════════════════╣
║  Endpoints:                                              ║
║  • POST /api/chat   - Chat with streaming                ║
║  • GET  /api/models - List available models              ║
║  • GET  /api/health - Health check                       ║
╚══════════════════════════════════════════════════════════╝
  `);
});

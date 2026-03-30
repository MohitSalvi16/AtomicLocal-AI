import { useState, useCallback, useRef } from 'react';

/**
 * Custom hook for managing chat state and streaming responses
 *
 * This hook handles:
 * - Message state management
 * - Sending messages to the backend
 * - Processing Server-Sent Events (SSE) for streaming
 * - Error handling
 */
export function useChat() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const abortControllerRef = useRef(null);

  /**
   * Send a message and handle the streaming response
   *
   * Streaming Logic:
   * 1. Add user message to state immediately (optimistic update)
   * 2. Create an empty assistant message placeholder
   * 3. Open SSE connection to backend
   * 4. As tokens arrive, append them to the assistant message
   * 5. Handle completion and errors gracefully
   */
  const sendMessage = useCallback(async (content, model = 'llama3') => {
    if (!content.trim() || isLoading) return;

    // Clear any previous errors
    setError(null);

    // Create new user message
    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: content.trim(),
    };

    // Create placeholder for assistant response
    const assistantMessage = {
      id: Date.now() + 1,
      role: 'assistant',
      content: '',
      isStreaming: true,
    };

    // Add both messages to state
    setMessages(prev => [...prev, userMessage, assistantMessage]);
    setIsLoading(true);

    // Create abort controller for cancellation
    abortControllerRef.current = new AbortController();

    try {
      // Prepare messages for API (all previous messages + new user message)
      const apiMessages = [...messages, userMessage].map(msg => ({
        role: msg.role,
        content: msg.content,
      }));

      // Make request to our backend
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          messages: apiMessages,
        }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      // Process the SSE stream
      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      let accumulatedContent = '';

      while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        // Decode the chunk
        const chunk = decoder.decode(value, { stream: true });

        // SSE format: "data: {json}\n\n"
        const lines = chunk.split('\n');

        for (const line of lines) {
          // Skip empty lines
          if (!line.trim()) continue;

          // Remove "data: " prefix
          if (!line.startsWith('data: ')) continue;

          const data = line.slice(6); // Remove "data: "

          // Check for stream end
          if (data === '[DONE]') {
            break;
          }

          try {
            const parsed = JSON.parse(data);

            // Check for errors from backend
            if (parsed.error) {
              throw new Error(parsed.message || 'An error occurred');
            }

            // Extract the content token from Ollama response
            // Ollama sends: { message: { content: "token" }, done: false }
            if (parsed.message?.content) {
              accumulatedContent += parsed.message.content;

              // Update the assistant message with new content
              setMessages(prev =>
                prev.map(msg =>
                  msg.id === assistantMessage.id
                    ? { ...msg, content: accumulatedContent }
                    : msg
                )
              );
            }

            // If Ollama signals done, exit the loop
            if (parsed.done) {
              break;
            }
          } catch (parseError) {
            // Ignore parse errors for malformed chunks
            if (parseError.message !== 'An error occurred') {
              console.warn('Parse error:', parseError);
            } else {
              throw parseError;
            }
          }
        }
      }

      // Mark streaming as complete
      setMessages(prev =>
        prev.map(msg =>
          msg.id === assistantMessage.id
            ? { ...msg, isStreaming: false }
            : msg
        )
      );
    } catch (err) {
      // Handle abort (user cancelled)
      if (err.name === 'AbortError') {
        setMessages(prev =>
          prev.map(msg =>
            msg.id === assistantMessage.id
              ? { ...msg, content: msg.content || '(Cancelled)', isStreaming: false }
              : msg
          )
        );
        return;
      }

      // Handle other errors
      console.error('Chat error:', err);
      setError(err.message || 'Failed to send message');

      // Update assistant message with error
      setMessages(prev =>
        prev.map(msg =>
          msg.id === assistantMessage.id
            ? {
                ...msg,
                content: `Error: ${err.message || 'Failed to get response'}`,
                isStreaming: false,
                isError: true,
              }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  }, [messages, isLoading]);

  /**
   * Stop the current streaming response
   */
  const stopGenerating = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  }, []);

  /**
   * Clear all messages
   */
  const clearChat = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    stopGenerating,
    clearChat,
  };
}

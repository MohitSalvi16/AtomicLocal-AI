import React, { useRef, useEffect, useState } from 'react';
import {
  Header,
  ChatMessage,
  ChatInput,
  TypingIndicator,
  WelcomeScreen,
} from './components';
import { useChat } from './hooks/useChat';
import { useModels } from './hooks/useModels';

function App() {
  const {
    messages,
    isLoading,
    error,
    sendMessage,
    stopGenerating,
    clearChat,
  } = useChat();

  const {
    models,
    selectedModel,
    setSelectedModel,
    isLoading: isLoadingModels,
  } = useModels();

  const [autoScroll, setAutoScroll] = useState(true);
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);

  useEffect(() => {
    if (autoScroll && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, autoScroll]);

  const handleScroll = () => {
    const container = messagesContainerRef.current;
    if (!container) return;
    const isAtBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight < 100;
    setAutoScroll(isAtBottom);
  };

  const handleSend = (content) => {
    sendMessage(content, selectedModel);
    setAutoScroll(true);
  };

  const handleExampleClick = (prompt) => {
    sendMessage(prompt, selectedModel);
    setAutoScroll(true);
  };

  const showTypingIndicator =
    isLoading &&
    messages.length > 0 &&
    messages[messages.length - 1].role === 'assistant' &&
    !messages[messages.length - 1].content;

  return (
    <div className="flex flex-col h-screen bg-surface-primary bg-grid-pattern">
      {/* Top gradient glow */}
      <div className="fixed top-0 left-0 right-0 h-40 gradient-glow pointer-events-none z-0" />

      <Header
        models={models}
        selectedModel={selectedModel}
        onModelSelect={setSelectedModel}
        onClearChat={clearChat}
        hasMessages={messages.length > 0}
        isLoadingModels={isLoadingModels}
      />

      {/* Gradient separator line */}
      <div className="gradient-line" />

      <main
        ref={messagesContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto relative z-10"
      >
        {messages.length === 0 ? (
          <WelcomeScreen onExampleClick={handleExampleClick} />
        ) : (
          <div className="max-w-3xl mx-auto px-4 py-6">
            {messages.map((message, index) => (
              <ChatMessage
                key={message.id}
                message={message}
                isLast={index === messages.length - 1}
              />
            ))}
            {showTypingIndicator && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>
        )}
      </main>

      {/* Error banner */}
      {error && (
        <div className="glass-strong border-t border-red-500/20 px-4 py-2.5">
          <p className="text-sm text-red-400 text-center flex items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
            {error}
          </p>
        </div>
      )}

      {/* Scroll to bottom */}
      {messages.length > 0 && !autoScroll && (
        <div className="flex justify-center py-2 relative z-10">
          <button
            onClick={() => {
              setAutoScroll(true);
              messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="
              flex items-center gap-1.5 px-3 py-1.5
              text-xs text-text-secondary hover:text-accent
              glass rounded-full
              hover:border-accent/30 hover:shadow-glow-sm
              transition-all duration-200
            "
          >
            <ArrowDownIcon className="w-3 h-3" />
            <span>Scroll to bottom</span>
          </button>
        </div>
      )}

      <div className="gradient-line" />

      <ChatInput
        onSend={handleSend}
        isLoading={isLoading}
        onStop={stopGenerating}
      />
    </div>
  );
}

function ArrowDownIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
    </svg>
  );
}

export default App;

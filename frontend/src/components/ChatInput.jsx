import React, { useState, useRef, useEffect } from 'react';

export function ChatInput({ onSend, isLoading, onStop }) {
  const [input, setInput] = useState('');
  const textareaRef = useRef(null);

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      textareaRef.current?.focus();
    }
  }, [isLoading]);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (input.trim() && !isLoading) {
      onSend(input);
      setInput('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleChange = (e) => {
    setInput(e.target.value);
    const textarea = e.target;
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px';
  };

  return (
    <div className="relative z-10 p-4 pb-5">
      <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
        <div className="glass-strong rounded-2xl p-1.5 shadow-glow-sm hover:shadow-glow-md transition-shadow duration-300">
          <div className="flex gap-2 items-end">
            <div className="flex-1 relative">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                placeholder={isLoading ? 'Generating response...' : 'Message your local AI...'}
                disabled={isLoading}
                rows={1}
                className="
                  w-full resize-none rounded-xl
                  bg-transparent text-text-primary placeholder-text-muted
                  px-4 py-3 text-sm
                  border-0 focus:ring-0 focus:outline-none
                  disabled:opacity-40 disabled:cursor-not-allowed
                  transition-colors
                "
                style={{ minHeight: '44px', maxHeight: '200px' }}
              />
            </div>

            {isLoading ? (
              <button
                type="button"
                onClick={onStop}
                className="
                  flex items-center justify-center
                  w-10 h-10 rounded-xl mb-0.5 mr-0.5
                  bg-red-500/20 hover:bg-red-500/30 border border-red-500/30
                  text-red-400 hover:text-red-300
                  transition-all duration-200
                "
                title="Stop generating"
              >
                <StopIcon className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim()}
                className={`
                  flex items-center justify-center
                  w-10 h-10 rounded-xl mb-0.5 mr-0.5
                  transition-all duration-200
                  ${input.trim()
                    ? 'bg-gradient-to-r from-accent to-cyan-400 text-white shadow-glow-sm hover:shadow-glow-md hover:scale-105'
                    : 'bg-surface-tertiary/50 text-text-muted cursor-not-allowed'
                  }
                `}
                title="Send message"
              >
                <SendIcon className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 mt-2.5">
          <span className="text-[10px] text-text-muted">
            <kbd className="px-1 py-0.5 rounded bg-surface-tertiary/50 border border-border-subtle text-[9px] font-mono">Enter</kbd> to send
          </span>
          <span className="text-[10px] text-text-muted">
            <kbd className="px-1 py-0.5 rounded bg-surface-tertiary/50 border border-border-subtle text-[9px] font-mono">Shift+Enter</kbd> new line
          </span>
        </div>
      </form>
    </div>
  );
}

function SendIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
    </svg>
  );
}

function StopIcon({ className }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <rect x="6" y="6" width="12" height="12" rx="2" />
    </svg>
  );
}

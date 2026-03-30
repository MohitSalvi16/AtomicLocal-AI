import React from 'react';

export function TypingIndicator() {
  return (
    <div className="flex gap-3 mb-5 animate-fade-in">
      {/* Avatar */}
      <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-gradient-to-br from-accent to-cyan-400 flex items-center justify-center mt-1 shadow-glow-sm">
        <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      </div>

      {/* Typing bubble */}
      <div className="bg-assistant-msg border border-border-subtle rounded-2xl rounded-tl-md px-4 py-3 shadow-inner-glow">
        <div className="flex items-center gap-1.5">
          <div className="typing-dot w-1.5 h-1.5 bg-accent rounded-full" />
          <div className="typing-dot w-1.5 h-1.5 bg-accent rounded-full" />
          <div className="typing-dot w-1.5 h-1.5 bg-accent rounded-full" />
        </div>
      </div>
    </div>
  );
}

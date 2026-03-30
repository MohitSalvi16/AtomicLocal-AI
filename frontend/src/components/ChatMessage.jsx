import React, { memo } from 'react';
import ReactMarkdown from 'react-markdown';
import { CodeBlock } from './CodeBlock';

export const ChatMessage = memo(function ChatMessage({ message, isLast }) {
  const isUser = message.role === 'user';
  const isStreaming = message.isStreaming;
  const isError = message.isError;

  return (
    <div className={`flex gap-3 mb-5 animate-fade-in ${isUser ? 'flex-row-reverse' : ''}`}>
      {/* Avatar */}
      <div className={`
        flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center mt-1
        ${isUser
          ? 'bg-gradient-to-br from-blue-500 to-indigo-600'
          : 'bg-gradient-to-br from-accent to-cyan-400 shadow-glow-sm'
        }
      `}>
        {isUser ? (
          <UserIcon className="w-3.5 h-3.5 text-white" />
        ) : (
          <BotIcon className="w-3.5 h-3.5 text-white" />
        )}
      </div>

      {/* Message bubble */}
      <div className={`
        max-w-[80%] rounded-2xl px-4 py-3
        ${isUser
          ? 'bg-user-msg border border-blue-500/15 rounded-tr-md'
          : isError
            ? 'bg-red-950/30 border border-red-500/20 text-red-300 rounded-tl-md'
            : 'bg-assistant-msg border border-border-subtle rounded-tl-md shadow-inner-glow'
        }
      `}>
        {/* Role label */}
        <div className={`text-[10px] font-medium uppercase tracking-wider mb-1.5
          ${isUser ? 'text-blue-400/60 text-right' : isError ? 'text-red-400/60' : 'text-accent/50'}
        `}>
          {isUser ? 'You' : 'Assistant'}
        </div>

        {isUser ? (
          <p className="whitespace-pre-wrap break-words text-text-primary text-sm">{message.content}</p>
        ) : (
          <div className="markdown-content text-sm">
            {message.content ? (
              <>
                <ReactMarkdown
                  components={{
                    code({ node, inline, className, children, ...props }) {
                      const match = /language-(\w+)/.exec(className || '');
                      const language = match ? match[1] : '';
                      if (!inline && (match || children?.toString().includes('\n'))) {
                        return (
                          <CodeBlock
                            language={language}
                            value={String(children).replace(/\n$/, '')}
                          />
                        );
                      }
                      return (
                        <code
                          className="bg-white/5 border border-border-subtle px-1.5 py-0.5 rounded text-xs font-mono text-accent-glow"
                          {...props}
                        >
                          {children}
                        </code>
                      );
                    },
                    a({ node, children, ...props }) {
                      return (
                        <a
                          className="text-accent hover:text-accent-glow hover:underline transition-colors"
                          target="_blank"
                          rel="noopener noreferrer"
                          {...props}
                        >
                          {children}
                        </a>
                      );
                    },
                    p({ node, children }) {
                      return <p className="mb-3 last:mb-0 leading-relaxed">{children}</p>;
                    },
                  }}
                >
                  {message.content}
                </ReactMarkdown>
                {isStreaming && (
                  <span className="inline-block w-1.5 h-4 bg-accent rounded-sm streaming-cursor ml-0.5 align-middle" />
                )}
              </>
            ) : isStreaming ? (
              <span className="inline-block w-1.5 h-4 bg-accent rounded-sm streaming-cursor" />
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
});

function UserIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0" />
    </svg>
  );
}

function BotIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  );
}

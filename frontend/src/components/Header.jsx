import React from 'react';
import { ModelSelector } from './ModelSelector';

export function Header({
  models,
  selectedModel,
  onModelSelect,
  onClearChat,
  hasMessages,
  isLoadingModels,
}) {
  return (
    <header className="glass-strong relative z-20 flex items-center justify-between px-5 py-3">
      <div className="flex items-center gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="relative group">
            {/* Outer glow */}
            <div className="absolute -inset-1 bg-gradient-to-br from-accent via-cyan-400 to-blue-500 rounded-xl opacity-30 blur-sm group-hover:opacity-50 transition-opacity duration-500" />
            <div className="relative w-9 h-9 flex items-center justify-center">
              <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
                {/* Tilted orbital paths */}
                <ellipse cx="60" cy="60" rx="52" ry="20" transform="rotate(-30 60 60)" stroke="url(#hr1)" strokeWidth="1.5" opacity="0.3" />
                <ellipse cx="60" cy="60" rx="52" ry="20" transform="rotate(30 60 60)" stroke="url(#hr2)" strokeWidth="1.5" opacity="0.3" />
                <ellipse cx="60" cy="60" rx="52" ry="20" transform="rotate(90 60 60)" stroke="url(#hr1)" strokeWidth="1.5" opacity="0.3" />

                {/* Core sphere */}
                <circle cx="60" cy="60" r="22" fill="url(#hcore)" />
                <circle cx="60" cy="60" r="22" stroke="url(#hcb)" strokeWidth="1.2" />
                <ellipse cx="55" cy="54" rx="9" ry="6" fill="white" opacity="0.07" />

                {/* AI text */}
                <text x="60" y="67" textAnchor="middle" fill="white" fontFamily="system-ui, sans-serif" fontSize="19" fontWeight="700" letterSpacing="1">AI</text>

                {/* Orbiting nodes */}
                <circle cx="60" cy="9" r="4.5" fill="url(#hnf)" />
                <circle cx="60" cy="9" r="2" fill="white" opacity="0.8" />
                <circle cx="103" cy="36" r="3.5" fill="url(#hnf)" />
                <circle cx="103" cy="36" r="1.5" fill="white" opacity="0.7" />
                <circle cx="17" cy="36" r="3.5" fill="url(#hnf)" />
                <circle cx="17" cy="36" r="1.5" fill="white" opacity="0.7" />

                <defs>
                  <linearGradient id="hr1" x1="10" y1="10" x2="110" y2="110"><stop stopColor="#0ea5e9"/><stop offset="1" stopColor="#06b6d4"/></linearGradient>
                  <linearGradient id="hr2" x1="110" y1="10" x2="10" y2="110"><stop stopColor="#22d3ee"/><stop offset="1" stopColor="#0ea5e9"/></linearGradient>
                  <radialGradient id="hcore" cx="50%" cy="42%" r="50%"><stop stopColor="#0ea5e9"/><stop offset="0.7" stopColor="#0369a1"/><stop offset="1" stopColor="#0c4a6e"/></radialGradient>
                  <linearGradient id="hcb" x1="38" y1="38" x2="82" y2="82"><stop stopColor="#38bdf8" stopOpacity="0.6"/><stop offset="1" stopColor="#0ea5e9" stopOpacity="0.2"/></linearGradient>
                  <radialGradient id="hnf" cx="40%" cy="35%" r="60%"><stop stopColor="#22d3ee"/><stop offset="1" stopColor="#0ea5e9"/></radialGradient>
                </defs>
              </svg>
            </div>
            {/* Live indicator dot */}
            <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-surface-primary animate-pulse" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-tight leading-none">
              Local LLM
            </h1>
            <span className="text-[10px] text-text-muted font-medium tracking-wider uppercase">
              Private & Offline
            </span>
          </div>
        </div>

        <div className="w-px h-6 bg-border-subtle mx-1" />

        <ModelSelector
          models={models}
          selectedModel={selectedModel}
          onSelect={onModelSelect}
          isLoading={isLoadingModels}
        />
      </div>

      <div className="flex items-center gap-2">
        {hasMessages && (
          <button
            onClick={onClearChat}
            className="
              flex items-center gap-1.5 px-3 py-1.5
              text-xs text-text-secondary hover:text-red-400
              rounded-lg transition-all duration-200
              hover:bg-red-500/10 border border-transparent hover:border-red-500/20
            "
            title="Clear chat"
          >
            <TrashIcon className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        )}
      </div>
    </header>
  );
}

function TrashIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  );
}

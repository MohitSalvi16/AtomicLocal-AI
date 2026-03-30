import React from 'react';

export function WelcomeScreen({ onExampleClick }) {
  const examples = [
    {
      icon: <BrainIcon />,
      title: 'Explain a concept',
      prompt: 'Explain quantum computing in simple terms',
      color: 'from-violet-500/20 to-purple-500/10',
      border: 'hover:border-violet-500/30',
    },
    {
      icon: <CodeIcon />,
      title: 'Write code',
      prompt: 'Write a Python function to find prime numbers',
      color: 'from-accent/20 to-cyan-500/10',
      border: 'hover:border-accent/30',
    },
    {
      icon: <PenIcon />,
      title: 'Help with writing',
      prompt: 'Help me write a professional email to request time off',
      color: 'from-emerald-500/20 to-green-500/10',
      border: 'hover:border-emerald-500/30',
    },
    {
      icon: <SparkleIcon />,
      title: 'Brainstorm ideas',
      prompt: 'Give me 5 creative project ideas for learning React',
      color: 'from-amber-500/20 to-orange-500/10',
      border: 'hover:border-amber-500/30',
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center h-full px-4 py-12">
      {/* Hero Logo */}
      <div className="text-center mb-10 animate-fade-in">
        <div className="relative inline-block mb-6">
          {/* Pulsing background rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-36 h-36 rounded-full border border-accent/5 animate-pulse-slow" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-28 h-28 rounded-full border border-accent/10" />
          </div>

          {/* Main glow behind logo */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-accent/10 blur-2xl" />
          </div>

          {/* Logo container */}
          <div className="relative w-36 h-36 flex items-center justify-center animate-float">
            <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
              {/* Outer orbit ring */}
              <ellipse cx="60" cy="60" rx="50" ry="50" stroke="url(#ring1)" strokeWidth="0.5" opacity="0.3" />
              <ellipse cx="60" cy="60" rx="38" ry="38" stroke="url(#ring1)" strokeWidth="0.5" opacity="0.15" />

              {/* Tilted orbital paths */}
              <ellipse cx="60" cy="60" rx="44" ry="18" transform="rotate(-30 60 60)" stroke="url(#ring1)" strokeWidth="0.8" opacity="0.25" />
              <ellipse cx="60" cy="60" rx="44" ry="18" transform="rotate(30 60 60)" stroke="url(#ring2)" strokeWidth="0.8" opacity="0.25" />
              <ellipse cx="60" cy="60" rx="44" ry="18" transform="rotate(90 60 60)" stroke="url(#ring3)" strokeWidth="0.8" opacity="0.25" />

              {/* Core sphere - layered for depth */}
              <circle cx="60" cy="60" r="18" fill="url(#core-bg)" />
              <circle cx="60" cy="60" r="18" fill="url(#core-shine)" />
              <circle cx="60" cy="60" r="18" stroke="url(#core-border)" strokeWidth="1" />

              {/* Inner glow highlight on sphere */}
              <ellipse cx="55" cy="54" rx="8" ry="6" fill="white" opacity="0.08" />

              {/* "AI" text in the center */}
              <text x="60" y="66" textAnchor="middle" fill="white" fontFamily="system-ui, sans-serif" fontSize="16" fontWeight="700" letterSpacing="1">
                AI
              </text>

              {/* Orbiting nodes on the rings */}
              {/* Top node */}
              <circle cx="60" cy="12" r="3.5" fill="url(#node-fill)" />
              <circle cx="60" cy="12" r="3.5" stroke="#22d3ee" strokeWidth="0.5" opacity="0.6" />
              <circle cx="60" cy="12" r="1.5" fill="white" opacity="0.8" />

              {/* Right node */}
              <circle cx="98" cy="38" r="3" fill="url(#node-fill)" />
              <circle cx="98" cy="38" r="3" stroke="#22d3ee" strokeWidth="0.5" opacity="0.5" />
              <circle cx="98" cy="38" r="1.2" fill="white" opacity="0.7" />

              {/* Left node */}
              <circle cx="22" cy="38" r="3" fill="url(#node-fill)" />
              <circle cx="22" cy="38" r="3" stroke="#22d3ee" strokeWidth="0.5" opacity="0.5" />
              <circle cx="22" cy="38" r="1.2" fill="white" opacity="0.7" />

              {/* Bottom-left node */}
              <circle cx="28" cy="90" r="2.5" fill="url(#node-fill)" />
              <circle cx="28" cy="90" r="2.5" stroke="#22d3ee" strokeWidth="0.5" opacity="0.4" />
              <circle cx="28" cy="90" r="1" fill="white" opacity="0.6" />

              {/* Bottom-right node */}
              <circle cx="92" cy="90" r="2.5" fill="url(#node-fill)" />
              <circle cx="92" cy="90" r="2.5" stroke="#22d3ee" strokeWidth="0.5" opacity="0.4" />
              <circle cx="92" cy="90" r="1" fill="white" opacity="0.6" />

              {/* Small particle dots */}
              <circle cx="75" cy="18" r="1" fill="#38bdf8" opacity="0.4" />
              <circle cx="45" cy="18" r="1" fill="#38bdf8" opacity="0.4" />
              <circle cx="105" cy="60" r="1" fill="#06b6d4" opacity="0.3" />
              <circle cx="15" cy="60" r="1" fill="#06b6d4" opacity="0.3" />
              <circle cx="80" cy="102" r="1" fill="#38bdf8" opacity="0.3" />
              <circle cx="40" cy="102" r="1" fill="#38bdf8" opacity="0.3" />

              <defs>
                <linearGradient id="ring1" x1="10" y1="10" x2="110" y2="110">
                  <stop stopColor="#0ea5e9" />
                  <stop offset="1" stopColor="#06b6d4" />
                </linearGradient>
                <linearGradient id="ring2" x1="110" y1="10" x2="10" y2="110">
                  <stop stopColor="#22d3ee" />
                  <stop offset="1" stopColor="#0ea5e9" />
                </linearGradient>
                <linearGradient id="ring3" x1="60" y1="10" x2="60" y2="110">
                  <stop stopColor="#38bdf8" />
                  <stop offset="1" stopColor="#0284c7" />
                </linearGradient>
                <radialGradient id="core-bg" cx="50%" cy="45%" r="50%">
                  <stop stopColor="#0ea5e9" />
                  <stop offset="0.7" stopColor="#0369a1" />
                  <stop offset="1" stopColor="#0c4a6e" />
                </radialGradient>
                <radialGradient id="core-shine" cx="40%" cy="35%" r="50%">
                  <stop stopColor="white" stopOpacity="0.15" />
                  <stop offset="1" stopColor="white" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="core-border" x1="42" y1="42" x2="78" y2="78">
                  <stop stopColor="#38bdf8" stopOpacity="0.6" />
                  <stop offset="1" stopColor="#0ea5e9" stopOpacity="0.2" />
                </linearGradient>
                <radialGradient id="node-fill" cx="40%" cy="35%" r="60%">
                  <stop stopColor="#22d3ee" />
                  <stop offset="1" stopColor="#0ea5e9" />
                </radialGradient>
              </defs>
            </svg>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">
          Local LLM
        </h2>
        <p className="text-text-secondary text-sm max-w-md mx-auto">
          Your private AI assistant. Powered by Ollama, runs entirely on your machine.
        </p>
      </div>

      {/* Example Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl w-full">
        {examples.map((example, index) => (
          <button
            key={index}
            onClick={() => onExampleClick(example.prompt)}
            className={`
              group text-left p-4 rounded-xl
              bg-gradient-to-br ${example.color}
              border border-border-subtle ${example.border}
              transition-all duration-300
              hover:shadow-glow-sm hover:-translate-y-0.5
              animate-slide-up
            `}
            style={{ animationDelay: `${index * 80}ms`, animationFillMode: 'backwards' }}
          >
            <div className="flex items-start gap-3">
              <div className="text-text-muted group-hover:text-text-secondary transition-colors mt-0.5">
                {example.icon}
              </div>
              <div>
                <h3 className="text-sm font-medium text-text-primary mb-0.5 group-hover:text-white transition-colors">
                  {example.title}
                </h3>
                <p className="text-xs text-text-muted leading-relaxed">
                  {example.prompt}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Status Bar */}
      <div className="mt-10 flex items-center gap-4 animate-fade-in" style={{ animationDelay: '400ms', animationFillMode: 'backwards' }}>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] text-text-muted">Ollama Connected</span>
        </div>
        <div className="w-px h-3 bg-border-subtle" />
        <span className="text-[11px] text-text-muted">
          <code className="text-accent/60 font-mono text-[10px]">localhost:11434</code>
        </span>
      </div>
    </div>
  );
}

function BrainIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z" />
      <path d="M10 21h4" />
      <path d="M9 17h6" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
    </svg>
  );
}

function PenIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
    </svg>
  );
}

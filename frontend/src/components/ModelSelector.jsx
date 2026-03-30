import React from 'react';

export function ModelSelector({ models, selectedModel, onSelect, isLoading }) {
  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <select
          id="model-select"
          value={selectedModel}
          onChange={(e) => onSelect(e.target.value)}
          disabled={isLoading}
          className="
            appearance-none
            bg-surface-tertiary/50 border border-border-subtle rounded-lg
            pl-3 pr-8 py-1.5 text-xs text-text-primary font-medium
            focus:border-accent/50 focus:ring-1 focus:ring-accent/20
            disabled:opacity-40 disabled:cursor-not-allowed
            transition-all duration-200 cursor-pointer
            hover:border-border-active hover:bg-surface-tertiary
          "
        >
          {models.length === 0 ? (
            <option value="">No models found</option>
          ) : (
            models.map((model) => (
              <option key={model.name} value={model.name}>
                {model.name}
              </option>
            ))
          )}
        </select>
        {/* Custom dropdown arrow */}
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
          <svg className="w-3 h-3 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {isLoading && (
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 border border-accent/40 border-t-accent rounded-full animate-spin" />
          <span className="text-[10px] text-text-muted">Loading...</span>
        </div>
      )}
    </div>
  );
}

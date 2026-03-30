import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook for fetching and managing available Ollama models
 */
export function useModels() {
  const [models, setModels] = useState([]);
  const [selectedModel, setSelectedModel] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Fetch available models from Ollama via our backend
   */
  const fetchModels = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/models');
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch models');
      }

      // Ollama returns { models: [{ name: "llama3:latest", ... }] }
      const modelList = data.models || [];
      setModels(modelList);

      // Auto-select first model if none selected
      if (modelList.length > 0 && !selectedModel) {
        setSelectedModel(modelList[0].name);
      }
    } catch (err) {
      console.error('Error fetching models:', err);
      setError(err.message);
      // Set some default models as fallback
      setModels([
        { name: 'llama3' },
        { name: 'mistral' },
        { name: 'codellama' },
      ]);
      if (!selectedModel) {
        setSelectedModel('llama3');
      }
    } finally {
      setIsLoading(false);
    }
  }, [selectedModel]);

  // Fetch models on mount
  useEffect(() => {
    fetchModels();
  }, []);

  return {
    models,
    selectedModel,
    setSelectedModel,
    isLoading,
    error,
    refetch: fetchModels,
  };
}

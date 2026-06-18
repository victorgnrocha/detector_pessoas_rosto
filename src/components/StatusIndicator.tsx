/**
 * StatusIndicator.tsx
 * 
 * Exibe o status atual como texto simples.
 */

"use client";

interface StatusIndicatorProps {
  isLoadingModels: boolean;
  isDetecting: boolean;
  error: string | null;
}

export default function StatusIndicator({
  isLoadingModels,
  isDetecting,
  error,
}: StatusIndicatorProps) {
  let statusText: string;

  if (error) {
    statusText = "Erro ao carregar";
  } else if (isLoadingModels) {
    statusText = "Carregando modelos de IA...";
  } else if (isDetecting) {
    statusText = "Detectando pessoas";
  } else {
    statusText = "Detecção pausada";
  }

  return (
    <p id="status-indicator" className="text-sm text-gray-500">
      {statusText}
    </p>
  );
}

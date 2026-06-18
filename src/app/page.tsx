/**
 * page.tsx — Página Principal
 * 
 * Layout simplificado:
 * - Fundo branco
 * - Webcam com overlay de detecção
 * - Texto "Pessoas detectadas:" + número
 * - Botão de controle
 */

"use client";

import { useFaceDetection } from "@/hooks/useFaceDetection";
import WebcamView from "@/components/WebcamView";
import StatusIndicator from "@/components/StatusIndicator";

export default function Home() {
  const {
    peopleCount,
    isLoadingModels,
    isDetecting,
    error,
    webcamRef,
    canvasRef,
    toggleDetection,
  } = useFaceDetection();

  return (
    <main
      id="main-page"
      className="
        min-h-screen bg-white
        flex flex-col items-center 
        px-4 py-8
        gap-6
      "
    >
      {/* Status */}
      <StatusIndicator
        isLoadingModels={isLoadingModels}
        isDetecting={isDetecting}
        error={error}
      />

      {/* Erro */}
      {error && (
        <div className="max-w-md w-full p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm text-center">
          {error}
        </div>
      )}

      {/* Webcam */}
      <WebcamView webcamRef={webcamRef} canvasRef={canvasRef} mirrored={true} />

      {/* Contagem de pessoas — texto simples */}
      <div className="text-center">
        <p className="text-lg text-gray-600">Pessoas detectadas:</p>
        <p id="current-count" className="text-6xl font-bold text-gray-900 tabular-nums">
          {peopleCount}
        </p>
      </div>

      {/* Botão de controle */}
      <button
        id="toggle-detection-button"
        onClick={toggleDetection}
        disabled={isLoadingModels}
        className="
          px-8 py-3 rounded-full
          font-semibold text-sm
          transition-all duration-300
          disabled:opacity-40 disabled:cursor-not-allowed
          bg-white border border-gray-300 text-gray-700
          hover:bg-gray-50 active:scale-95
        "
      >
        {isLoadingModels
          ? "⏳ Carregando..."
          : isDetecting
            ? "⏸️ Pausar Detecção"
            : "▶️ Iniciar Detecção"}
      </button>
    </main>
  );
}

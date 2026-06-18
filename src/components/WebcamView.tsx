/**
 * WebcamView.tsx
 * 
 * Componente que renderiza a webcam com um canvas overlay por cima.
 * O canvas é usado para desenhar as caixas delimitadoras dos rostos.
 * 
 * A webcam (react-webcam) captura o vídeo,
 * e o canvas sobreposto mostra as detecções em tempo real.
 * 
 * Ambos os elementos (video e canvas) são controlados via refs
 * passadas pelo hook useFaceDetection.
 */

"use client";

import React from "react";
import Webcam from "react-webcam";

interface WebcamViewProps {
  /** Ref para o componente Webcam (usado pelo hook de detecção) */
  webcamRef: React.RefObject<Webcam | null>;
  /** Ref para o canvas overlay (usado para desenhar detecções) */
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  /** Se o vídeo deve ser espelhado (selfie mode) */
  mirrored?: boolean;
}

// Configurações da câmera
const VIDEO_CONSTRAINTS: MediaTrackConstraints = {
  width: 640,
  height: 480,
  facingMode: "user", // Câmera frontal
};

export default function WebcamView({
  webcamRef,
  canvasRef,
  mirrored = true,
}: WebcamViewProps) {
  return (
    <div
      id="webcam-container"
      className="
        relative w-full max-w-[640px] 
        rounded-2xl overflow-hidden
        border border-gray-200
        shadow-lg
        bg-gray-100
      "
    >
      {/* Webcam: captura o vídeo da câmera */}
      <Webcam
        ref={webcamRef}
        audio={false}
        mirrored={mirrored}
        videoConstraints={VIDEO_CONSTRAINTS}
        className="w-full h-auto block"
        screenshotFormat="image/jpeg"
      />

      {/* Canvas Overlay: desenhado por cima do vídeo */}
      {/* Posicionado absolutamente para ficar exatamente sobre o vídeo */}
      <canvas
        ref={canvasRef}
        className="
          absolute top-0 left-0 
          w-full h-full
          pointer-events-none
        "
      />

      {/* Efeito de borda brilhante sutil */}
      <div
        className="
          absolute inset-0 rounded-2xl
          border border-white/5
          pointer-events-none
        "
      />
    </div>
  );
}

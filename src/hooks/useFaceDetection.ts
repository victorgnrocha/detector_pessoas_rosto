/**
 * useFaceDetection.ts
 * 
 * Hook customizado que gerencia todo o ciclo de vida da detecção facial:
 * 1. Carrega os modelos na montagem do componente
 * 2. Executa detecção em loop contínuo no vídeo da webcam
 * 3. Desenha as caixas delimitadoras no canvas overlay
 * 4. Retorna a contagem atual de pessoas detectadas
 * 
 * Isso separa toda a lógica de detecção da camada visual (componentes).
 */

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";
import {
  loadFaceDetectionModels,
  detectAllFaces,
  faceapi,
} from "@/lib/faceApiLoader";

// Intervalo entre detecções (em ms) — controla o FPS da detecção
const DETECTION_INTERVAL_MS = 500;

export interface FaceDetectionState {
  /** Quantidade de pessoas detectadas no frame atual */
  peopleCount: number;
  /** Total acumulado de pessoas únicas detectadas na sessão */
  totalPeopleDetected: number;
  /** Indica se os modelos estão carregando */
  isLoadingModels: boolean;
  /** Indica se a detecção está ativa */
  isDetecting: boolean;
  /** Mensagem de erro, se houver */
  error: string | null;
  /** Ref para o componente Webcam */
  webcamRef: React.RefObject<Webcam | null>;
  /** Ref para o canvas overlay */
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  /** Função para iniciar/parar a detecção */
  toggleDetection: () => void;
  /** Reseta o contador total */
  resetTotal: () => void;
}

export function useFaceDetection(): FaceDetectionState {
  // ============================================
  // ESTADOS
  // ============================================
  const [peopleCount, setPeopleCount] = useState(0);
  const [totalPeopleDetected, setTotalPeopleDetected] = useState(0);
  const [isLoadingModels, setIsLoadingModels] = useState(true);
  const [isDetecting, setIsDetecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ============================================
  // REFS
  // ============================================
  const webcamRef = useRef<Webcam | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const maxPeopleRef = useRef(0); // Rastreia o máximo de pessoas já vistas

  // ============================================
  // PASSO 1: Carregar os modelos ao montar
  // ============================================
  useEffect(() => {
    async function initModels() {
      try {
        setIsLoadingModels(true);
        await loadFaceDetectionModels();
        setIsLoadingModels(false);
        setIsDetecting(true); // Auto-inicia detecção após carregar
      } catch (err) {
        setError(
          `Erro ao carregar modelos: ${err instanceof Error ? err.message : String(err)}`
        );
        setIsLoadingModels(false);
      }
    }
    initModels();
  }, []);

  // ============================================
  // PASSO 2: Loop de detecção contínua
  // ============================================
  const runDetection = useCallback(async () => {
    // Verifica se a webcam e o canvas estão prontos
    const video = webcamRef.current?.video;
    const canvas = canvasRef.current;

    if (!video || !canvas || video.readyState !== 4) {
      return; // Vídeo ainda não está pronto
    }

    try {
      // Detecta todos os rostos no frame atual do vídeo
      const detections = await detectAllFaces(video);

      // Atualiza a contagem atual
      const currentCount = detections.length;
      setPeopleCount(currentCount);

      // Atualiza o total acumulado (máximo de pessoas vistas de uma vez)
      if (currentCount > maxPeopleRef.current) {
        maxPeopleRef.current = currentCount;
        setTotalPeopleDetected(currentCount);
      }

      // ============================================
      // PASSO 3: Desenhar as caixas no canvas overlay
      // ============================================
      const displaySize = {
        width: video.videoWidth,
        height: video.videoHeight,
      };

      // Ajusta o tamanho do canvas para coincidir com o vídeo
      faceapi.matchDimensions(canvas, displaySize);

      // Redimensiona as detecções para o tamanho do display
      const resizedDetections = faceapi.resizeResults(detections, displaySize);

      // Limpa o canvas anterior
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }

      // Desenha as caixas delimitadoras ao redor de cada rosto
      faceapi.draw.drawDetections(canvas, resizedDetections);
    } catch (err) {
      console.error("Erro na detecção:", err);
    }
  }, []);

  // ============================================
  // PASSO 4: Gerenciar o intervalo de detecção
  // ============================================
  useEffect(() => {
    if (isDetecting && !isLoadingModels) {
      // Inicia o loop de detecção
      intervalRef.current = setInterval(runDetection, DETECTION_INTERVAL_MS);
    } else {
      // Para o loop
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    // Cleanup ao desmontar
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isDetecting, isLoadingModels, runDetection]);

  // ============================================
  // CONTROLES
  // ============================================
  const toggleDetection = useCallback(() => {
    setIsDetecting((prev) => !prev);
  }, []);

  const resetTotal = useCallback(() => {
    maxPeopleRef.current = 0;
    setTotalPeopleDetected(0);
    setPeopleCount(0);
  }, []);

  return {
    peopleCount,
    totalPeopleDetected,
    isLoadingModels,
    isDetecting,
    error,
    webcamRef,
    canvasRef,
    toggleDetection,
    resetTotal,
  };
}

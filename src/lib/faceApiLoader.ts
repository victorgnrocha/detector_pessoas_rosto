/*
  faceApiLoader.ts
  
  Módulo utilitário para carregar os modelos do modern-face-api.
  Centraliza a lógica de carregamento para reutilização.
  
  Os modelos ficam em /public/models e são carregados via HTTP.
  Usamos o SSD MobileNet V1 para detecção de rostos (alta precisão).
 */

import * as faceapi from "modern-face-api";

// Caminho dos modelos no diretório público
const MODEL_URL = "/models";

/**
  Carrega os modelos necessários para detecção de rostos.
  Só precisa ser chamado uma vez na inicialização.
  
  Modelos carregados:
  - ssdMobilenetv1: Detector de rostos principal (boa precisão)
  - tinyFaceDetector: Detector alternativo (mais rápido, menor precisão)
 */
export async function loadFaceDetectionModels(): Promise<void> {
  await Promise.all([
    faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL),
    faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
  ]);
}

/**
  Detecta todos os rostos em um elemento de vídeo ou imagem.
  Retorna um array de detecções com caixas delimitadoras.
  
  @param input - Elemento HTMLVideoElement ou HTMLImageElement
  @returns Array de detecções de rostos
 */
export async function detectAllFaces(
  input: HTMLVideoElement | HTMLImageElement | HTMLCanvasElement
) {
  // Usa SSD MobileNet V1 com confiança mínima de 50%
  const detections = await faceapi.detectAllFaces(
    input,
    new faceapi.SsdMobilenetv1Options({ minConfidence: 0.5 })
  );

  return detections;
}

// Re-exporta o faceapi para uso nos componentes de desenho
export { faceapi };

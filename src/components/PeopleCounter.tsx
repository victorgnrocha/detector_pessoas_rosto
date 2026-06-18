/**
 * PeopleCounter.tsx
 * 
 * Componente que exibe a contagem de pessoas de forma visual e atrativa.
 * Mostra:
 * - Contagem atual (pessoas visíveis agora)
 * - Total máximo detectado na sessão
 * 
 * Design com glassmorphism e números grandes para fácil leitura.
 */

"use client";

interface PeopleCounterProps {
  /** Pessoas detectadas no frame atual */
  currentCount: number;
  /** Máximo de pessoas detectadas na sessão */
  totalDetected: number;
  /** Callback para resetar o total */
  onReset: () => void;
}

export default function PeopleCounter({
  currentCount,
  totalDetected,
  onReset,
}: PeopleCounterProps) {
  return (
    <div
      id="people-counter"
      className="flex flex-col sm:flex-row gap-4 w-full max-w-md"
    >
      {/* Card: Contagem Atual */}
      <div
        className="
          flex-1 rounded-2xl p-6 
          bg-gradient-to-br from-cyan-500/20 to-blue-600/20
          border border-cyan-400/20
          backdrop-blur-md
          text-center
          transition-all duration-300
          hover:scale-[1.02] hover:border-cyan-400/40
        "
      >
        <p className="text-xs uppercase tracking-widest text-cyan-300/80 mb-1">
          Agora
        </p>
        <p
          id="current-count"
          className="
            text-5xl font-bold text-white 
            tabular-nums leading-tight
            transition-all duration-200
          "
        >
          {currentCount}
        </p>
        <p className="text-sm text-white/50 mt-1">
          {currentCount === 1 ? "pessoa" : "pessoas"}
        </p>
      </div>

      {/* Card: Total Máximo */}
      <div
        className="
          flex-1 rounded-2xl p-6 
          bg-gradient-to-br from-violet-500/20 to-purple-600/20
          border border-violet-400/20
          backdrop-blur-md
          text-center
          transition-all duration-300
          hover:scale-[1.02] hover:border-violet-400/40
          relative
        "
      >
        <p className="text-xs uppercase tracking-widest text-violet-300/80 mb-1">
          Máximo
        </p>
        <p
          id="total-count"
          className="
            text-5xl font-bold text-white 
            tabular-nums leading-tight
          "
        >
          {totalDetected}
        </p>
        <p className="text-sm text-white/50 mt-1">
          {totalDetected === 1 ? "pessoa" : "pessoas"}
        </p>

        {/* Botão de reset */}
        <button
          id="reset-button"
          onClick={onReset}
          className="
            absolute top-2 right-2
            w-7 h-7 rounded-full
            flex items-center justify-center
            text-white/30 hover:text-white/80
            hover:bg-white/10
            transition-all duration-200
            text-xs
          "
          title="Resetar contagem"
        >
          ↺
        </button>
      </div>
    </div>
  );
}

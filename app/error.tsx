"use client";

import { Button } from "@/components/ui/Button";
import { useEffect } from "react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Podrías enviar el error a un servicio como Sentry aquí
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center space-y-6">
      <div className="bg-red-500/10 p-4 rounded-full">
        <svg
          className="w-12 h-12 text-red-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
      </div>

      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-white">¡Vaya! Algo salió mal</h2>
        <p className="text-gray-400 max-w-md mx-auto">
          Ha ocurrido un error inesperado al cargar esta sección.
          {error.message && <span className="block mt-2 font-mono text-xs opacity-50">{error.message}</span>}
        </p>
      </div>

      <div className="flex gap-4">
        <Button onClick={() => reset()}>
          Reintentar
        </Button>
        <Button variant="secondary" onClick={() => window.location.href = "/"}>
          Ir al Inicio
        </Button>
      </div>
    </div>
  );
}
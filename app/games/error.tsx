"use client";

import { Button } from "@/components/ui/Button";

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function GamesError({ error, reset }: ErrorProps) {
  return (
    <div className="min-h-[40vh] flex flex-col items-center justify-center p-8 text-center space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-red-500">
          Error al cargar los juegos
        </h2>
        <p className="text-gray-400 max-w-sm">
          No pudimos conectar con la base de datos de juegos. Por favor, verifica tu conexión e intenta de nuevo.
        </p>
      </div>

      <Button onClick={() => reset()}>
        Reintentar ahora
      </Button>
    </div>
  );
}
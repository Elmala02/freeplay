"use client";

import { Game } from "@/types/game";
import GameCard from "./GameCard";

// ─────────────────────────────────────────────
// GameGrid — grilla responsiva de tarjetas de juego
// Separada de GameFilters para mantener separación de responsabilidades
// ─────────────────────────────────────────────

interface GameGridProps {
    games: Game[];
}

export default function GameGrid({ games }: GameGridProps) {
    if (games.length === 0) {
        return (
            <div className="text-center py-16 text-gray-500">
                <p className="text-lg">No se encontraron juegos con esos filtros.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {games.map((game) => (
                <GameCard key={game.id} game={game} />
            ))}
        </div>
    );
}

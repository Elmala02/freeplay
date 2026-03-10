import { getGames } from "@/lib/api";
import GameFilters from "@/components/games/GameFilters";
import { Game } from "@/types/game";
import type { Metadata } from "next";

// ─────────────────────────────────────────────
// Metadata de la página de catálogo
// ─────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Catálogo de Juegos",
  description: "Busca y filtra entre cientos de juegos gratuitos.",
};

// ─────────────────────────────────────────────
// GamesPage — listado completo de juegos con filtros
// ─────────────────────────────────────────────

interface Props {
  searchParams: Promise<{
    platform?: string;
    category?: string;
  }>;
}

export default async function GamesPage({ searchParams }: Props) {
  const { platform, category } = await searchParams;

  const games: Game[] = await getGames(platform, category);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Catálogo de Juegos</h1>
      <GameFilters games={games} />
    </div>
  );
}

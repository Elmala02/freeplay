import { getGames } from "@/lib/api";
import GameFilters from "@/components/games/GameFilters";
import { Game } from "@/types/game";
import type { Metadata } from "next";

// ─────────────────────────────────────────────
// Metadata de la página de catálogo
// ─────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Catálogo de Juegos | FreePlay",
  description: "Busca y filtra entre cientos de juegos gratuitos. La base de datos definitiva de juegos gratis para PC y navegador.",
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

  // Los datos se obtienen en el servidor (Server Component) para mejor SEO y rendimiento
  const games: Game[] = await getGames(platform, category);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12 space-y-4">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">
          Catálogo <span className="text-primary">Completo</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Explora nuestra colección curada de juegos gratuitos de alta calidad.
          Filtra por género o plataforma para encontrar tu próximo favorito.
        </p>
      </div>

      <GameFilters games={games} />
    </div>
  );
}

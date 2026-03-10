"use client";

import { useMemo, useState } from "react";
import { Game, SortOrder } from "@/types/game";
import { toTimestamp } from "@/lib/utils";
import GameGrid from "./GameGrid";

// ─────────────────────────────────────────────
// GameFilters — barra de búsqueda + filtros de género y orden
// Delega el renderizado de tarjetas a <GameGrid>
// ─────────────────────────────────────────────

interface Props {
  games: Game[];
}

export default function GameFilters({ games }: Props) {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState<string>("all");
  const [sort, setSort] = useState<SortOrder>("recent");

  // Géneros únicos extraídos de la lista de juegos
  const genres = useMemo(() => {
    const set = new Set<string>();
    games.forEach((g) => {
      if (g.genre) set.add(g.genre);
    });
    return ["all", ...Array.from(set).sort()];
  }, [games]);

  // Lista filtrada y ordenada
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = games.filter((g) => {
      const matchText = !q || g.title.toLowerCase().includes(q);
      const matchGenre = genre === "all" || g.genre === genre;
      return matchText && matchGenre;
    });
    return list.sort((a, b) => {
      const ta = toTimestamp(a.release_date);
      const tb = toTimestamp(b.release_date);
      return sort === "recent" ? tb - ta : ta - tb;
    });
  }, [games, query, genre, sort]);

  const inputBase =
    "px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white";

  return (
    <div className="space-y-6">
      {/* Controles de filtrado */}
      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por nombre…"
          className={`w-full sm:w-1/2 ${inputBase}`}
        />

        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          className={`w-full sm:w-1/4 ${inputBase}`}
        >
          {genres.map((g) => (
            <option key={g} value={g}>
              {g === "all" ? "Todos los géneros" : g}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) =>
            setSort(e.target.value === "oldest" ? "oldest" : "recent")
          }
          className={`w-full sm:w-1/4 ${inputBase}`}
        >
          <option value="recent">Más reciente primero</option>
          <option value="oldest">Más antiguo primero</option>
        </select>
      </div>

      {/* Grilla de resultados */}
      <GameGrid games={filtered} />
    </div>
  );
}

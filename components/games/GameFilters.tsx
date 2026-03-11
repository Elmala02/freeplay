"use client";

import { useMemo, useState } from "react";
import { Game, SortOrder } from "@/types/game";
import { toTimestamp } from "@/lib/utils";
import GameGrid from "./GameGrid";
import { Input } from "@/components/ui/Input";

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

  const selectBase =
    "flex h-11 w-full rounded-xl border border-border bg-background/50 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 backdrop-blur-sm transition-all duration-200 focus:bg-background appearance-none cursor-pointer";

  return (
    <div className="space-y-8">
      {/* Controles de filtrado */}
      <div className="flex flex-col md:flex-row gap-4 items-center bg-card/30 p-4 rounded-2xl backdrop-blur-md border border-border/50 shadow-sm">
        <div className="relative w-full md:flex-[2]">
          <Input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nombre o palabra clave..."
            className="pl-4"
          />
        </div>

        <div className="flex gap-4 w-full md:flex-1">
          <div className="relative w-full">
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className={selectBase}
            >
              {genres.map((g) => (
                <option key={g} value={g}>
                  {g === "all" ? "Género: Todos" : g}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
              <span className="text-xs">▼</span>
            </div>
          </div>

          <div className="relative w-full">
            <select
              value={sort}
              onChange={(e) =>
                setSort(e.target.value === "oldest" ? "oldest" : "recent")
              }
              className={selectBase}
            >
              <option value="recent">Nuevos primero</option>
              <option value="oldest">Antiguos primero</option>
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
              <span className="text-xs">▼</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grilla de resultados */}
      <div className="min-h-[400px]">
        <GameGrid games={filtered} />
      </div>
    </div>
  );
}

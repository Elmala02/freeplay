"use client";

import { Game } from "@/types/game";
import Image from "next/image";
import Link from "next/link";
import { memo } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

// ─────────────────────────────────────────────
// GameCard — tarjeta individual de juego
// Muestra thumbnail, título y género
// ─────────────────────────────────────────────

interface GameCardProps {
  game: Game;
}

function GameCard({ game }: GameCardProps) {
  return (
    <Link href={`/games/${game.id}`}>
      <Card className="group hover:scale-[1.03] transition-transform duration-300">
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={game.thumbnail}
            alt={game.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Badge variant="primary">{game.platform}</Badge>
          </div>
        </div>

        <CardContent className="p-4">
          <h2 className="font-bold text-lg line-clamp-1 group-hover:text-primary transition-colors">
            {game.title}
          </h2>
          <div className="flex items-center justify-between mt-2">
            <p className="text-sm text-muted-foreground">{game.genre}</p>
            <Badge variant="default" className="text-[10px] py-0 px-1.5 opacity-70">
              {game.release_date.split('-')[0]}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

export default memo(GameCard);
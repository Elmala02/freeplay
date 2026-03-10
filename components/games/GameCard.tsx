"use client";

import { Game } from "@/types/game";
import Image from "next/image";
import Link from "next/link";
import { memo } from "react";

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
      <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">
        <Image
          src={game.thumbnail}
          alt={game.title}
          width={400}
          height={225}
          className="w-full object-cover"
        />

        <div className="p-4 text-white">
          <h2 className="font-bold">{game.title}</h2>
          <p className="text-sm text-gray-400">{game.genre}</p>
        </div>
      </div>
    </Link>
  );
}

export default memo(GameCard);
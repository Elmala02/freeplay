import { getGameById } from "@/lib/api";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";

// ─────────────────────────────────────────────
// Metadata dinámica por juego
// ─────────────────────────────────────────────

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const game = await getGameById(id);
  if (!game) return { title: "Juego no encontrado" };
  return {
    title: game.title,
    description: game.short_description,
  };
}

// ─────────────────────────────────────────────
// GameDetail — página de detalle de un juego
// ─────────────────────────────────────────────

export default async function GameDetailPage({ params }: Props) {
  const { id } = await params;
  const game = await getGameById(id);

  if (!game) {
    notFound();
  }

  return (
    <div className="p-8 text-white max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">{game.title}</h1>

      <div className="relative aspect-video w-full mb-8">
        <Image
          src={game.thumbnail}
          alt={game.title}
          fill
          className="rounded-2xl object-cover shadow-2xl"
          priority
        />
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <Badge variant="primary">{game.genre}</Badge>
        <Badge variant="secondary">{game.platform}</Badge>
        {game.publisher && (
          <Badge variant="outline">{game.publisher}</Badge>
        )}
      </div>

      <div className="prose prose-invert max-w-none">
        <p className="text-lg leading-relaxed text-gray-300">
          {game.description || game.short_description}
        </p>
      </div>

      {game.minimum_system_requirements && (
        <div className="mt-12 p-6 bg-gray-900/50 rounded-2xl border border-gray-800">
          <h2 className="text-2xl font-bold mb-4">Requisitos del Sistema</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-500 block">SO</span>
              <p>{game.minimum_system_requirements.os}</p>
            </div>
            <div>
              <span className="text-gray-500 block">Procesador</span>
              <p>{game.minimum_system_requirements.processor}</p>
            </div>
            <div>
              <span className="text-gray-500 block">Memoria</span>
              <p>{game.minimum_system_requirements.memory}</p>
            </div>
            <div>
              <span className="text-gray-500 block">Gráficos</span>
              <p>{game.minimum_system_requirements.graphics}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
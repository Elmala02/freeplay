import { Game, GameDetail } from "@/types/game";

const BASE_URL = "https://www.freetogame.com/api";

// ─────────────────────────────────────────────
// Obtener listado de juegos (con filtros opcionales)
// ─────────────────────────────────────────────

export async function getGames(
    platform?: string,
    category?: string
): Promise<Game[]> {
    const params = new URLSearchParams();
    if (platform) params.append("platform", platform);
    if (category) params.append("category", category);

    const query = params.toString();
    const url = query ? `${BASE_URL}/games?${query}` : `${BASE_URL}/games`;

    const res = await fetch(url, {
        next: { revalidate: 60 },
    });

    if (!res.ok) {
        throw new Error(`Error al obtener juegos (${res.status})`);
    }

    return res.json() as Promise<Game[]>;
}

// ─────────────────────────────────────────────
// Obtener detalle completo de un juego por ID
// ─────────────────────────────────────────────

export async function getGameById(id: string): Promise<GameDetail | null> {
    const res = await fetch(`${BASE_URL}/game?id=${id}`, {
        cache: "no-store",
    });

    if (!res.ok) {
        return null;
    }

    return res.json() as Promise<GameDetail>;
}

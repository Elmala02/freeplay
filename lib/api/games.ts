import { Game, GameDetail } from "@/types/game";

// De acá estamos chupando toda la data. La API de FreeToGame es abierta y va genial.
const BASE_URL = "https://www.freetogame.com/api";

// ─────────────────────────────────────────────
// Obtener listado general de juegos
// ─────────────────────────────────────────────

// Esta función básicamente pega un grito al servidor pidiendo los juegos.
// Le podemos pasar filtros opcionales si queremos acortar la lista.
export async function getGames(
    platform?: string,
    category?: string
): Promise<Game[]> {
    // Usamos URLSearchParams para armar los queries. Es mucho más limpio
    // que andar concatenando strings a mano con "?" y "&".
    const params = new URLSearchParams();
    
    // Si nos pasaron plataforma o categoría, las sumamos al query
    if (platform) params.append("platform", platform);
    if (category) params.append("category", category);

    const query = params.toString();
    
    // Armamos la URL final dependiendo de si hay filtros o no.
    const url = query ? `${BASE_URL}/games?${query}` : `${BASE_URL}/games`;

    // Acá pegamos el fetch. 
    // Detalle de Next.js: le clavamos un revalidate de 60 segundos 
    // para que cachee la respuesta un ratito y no reventar la API si entra mucha gente de golpe.
    const res = await fetch(url, {
        next: { revalidate: 60 },
    });

    // Siempre hay que atajarse por si la API se cae o tira error 500
    if (!res.ok) {
        throw new Error(`Explotó todo al pedir los juegos. Código: ${res.status}`);
    }

    // Casteamos a Promise<Game[]> para que TypeScript nos deje de molestar
    // y nos de autocompletado en el frontend.
    return res.json() as Promise<Game[]>;
}

// ─────────────────────────────────────────────
// Obtener el detalle de un juego en particular
// ─────────────────────────────────────────────

// Lo mismo que arriba, pero pasándole un ID específico para traer 
// requisitos del sistema, capturas y todo ese choclo de datos extras.
export async function getGameById(id: string): Promise<GameDetail | null> {
    // Fíjate que acá le metí cache: 'no-store'. 
    // No quiero cachear el detalle para estar seguro de que siempre traigo la data fresca.
    const res = await fetch(`${BASE_URL}/game?id=${id}`, {
        cache: "no-store",
    });

    // Si el ID no existe o la API falla, prefiero devolver null
    // y manejar el estado de "no encontrado" en un componente, sin tirar un error duro.
    if (!res.ok) {
        return null; 
    }

    // Va el juego completo de vuelta pa' arriba.
    return res.json() as Promise<GameDetail>;
}


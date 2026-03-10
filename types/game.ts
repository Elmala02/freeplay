// ─────────────────────────────────────────────
// Tipos base — respuesta de listado de la API
// ─────────────────────────────────────────────

export interface Game {
  id: number;
  title: string;
  thumbnail: string;
  short_description: string;
  genre: string;
  platform: string;
  publisher: string;
  developer: string;
  release_date: string;
  game_url: string;
}

// ─────────────────────────────────────────────
// Tipo extendido — respuesta de detalle de juego
// ─────────────────────────────────────────────

export interface Screenshot {
  id: number;
  image: string;
}

export interface SystemRequirements {
  os: string;
  processor: string;
  memory: string;
  graphics: string;
  storage: string;
}

export interface GameDetail extends Game {
  description: string;
  minimum_system_requirements?: SystemRequirements;
  screenshots?: Screenshot[];
  status: string;
}

// ─────────────────────────────────────────────
// Tipos de filtro / UI
// ─────────────────────────────────────────────

export type SortOrder = "recent" | "oldest";

export interface GameFiltersState {
  query: string;
  genre: string;
  sort: SortOrder;
}
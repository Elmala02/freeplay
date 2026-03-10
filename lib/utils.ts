// ─────────────────────────────────────────────
// Utilidades genéricas del proyecto
// ─────────────────────────────────────────────

/**
 * Convierte una fecha ISO a timestamp numérico.
 * Retorna 0 si la fecha es inválida o está ausente.
 */
export function toTimestamp(date?: string): number {
    if (!date) return 0;
    const t = Date.parse(date);
    return Number.isNaN(t) ? 0 : t;
}

/**
 * Combina clases CSS de forma condicional.
 * Alternativa ligera a classnames/clsx.
 */
export function cn(...classes: (string | false | null | undefined)[]): string {
    return classes.filter(Boolean).join(" ");
}

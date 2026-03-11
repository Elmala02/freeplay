import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// La bendita función "cn" que copiamos de shadcn. 
// Básicamente agarra todas las clases locas que le pasemos y resuelve conflictos.
// Si le dices "bg-red-500" y luego "bg-blue-500", tailwind-merge entiende que querías la azul y borra la roja, 
// así no ensuciamos el dom con clases compitiendo.
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// Me armé este helper para parsear fechas string (ej. "2024-03-11") a un número en milisegundos.
// Retorna 0 si viene una fecha falopa o nada, para no rompernos todo con un NaN re feo.
export function toTimestamp(date?: string): number {
    // Si la fecha viene vacía, no nos quemamos la cabeza
    if (!date) return 0;
    
    // Tratamos de parsearla normalito
    const t = Date.parse(date);
    
    // Y atajamos si el resultado es NaN por cualquier motivo extraño
    return Number.isNaN(t) ? 0 : t;
}

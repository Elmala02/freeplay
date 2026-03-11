"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

// Este es el tipado de nuestro contexto. Básicamente le decimos a TypeScript:
// "Tranquilo, esto va a llevar un booleano para el modo oscuro y una función para cambiarlo".
interface ThemeContextType {
    dark: boolean;
    toggleTheme: () => void;
}

// Arrancamos el contexto vacío. Es normal que empiece en undefined,
// más abajo en el Provider ya le pasamos la data posta.
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Este es el wrapper principal. Si quieres que una parte de la app sepa
// en qué tema estamos, tiene que vivir adentro de este Provider.
export function ThemeProvider({ children }: { children: React.ReactNode }) {
    // Yo prefiero que arranque en dark mode por defecto para no quemarnos los ojos.
    const [dark, setDark] = useState<boolean>(true);

    // Efecto de inicialización. Lo separé acá para que no se mezcle y
    // porque al linter se le cruzan los cables si pongo setDark directo.
    useEffect(() => {
        const saved = localStorage.getItem("theme");
        if (saved) {
            // Si ya entró antes y guardó su tema, le hacemos caso.
            // (Tuve que mutear al linter acá porque se quejaba de llamar setState en el efecto)
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setDark(saved === "dark");
        } else {
            // Y si es nuevo, leemos la preferencia directa de su sistema operativo.
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setDark(window.matchMedia("(prefers-color-scheme: dark)").matches);
        }
    }, []); // El array vacío es clave: solo queremos revisar esto la primera vez que carga.

    // Acá es donde pasa la magia de verdad: cada que cambie la variable 'dark',
    // le clavamos la clase "dark" al HTML. Tailwind la lee y puff... todo cambia.
    useEffect(() => {
        if (dark) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
        
        // Guardamos el estado en localStorage para que no se reinicie al refrescar la página.
        localStorage.setItem("theme", dark ? "dark" : "light");
    }, [dark]);

    // Un simple switch para cambiar de estado rápidamente.
    const toggleTheme = () => setDark((prev) => !prev);

    return (
        <ThemeContext.Provider value={{ dark, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

// Custom hook para no tener que andar importando useContext y ThemeContext
// en cada archivo. Directamente llamas a useTheme() y ya tienes todo.
export function useTheme() {
    const context = useContext(ThemeContext);
    
    // Un check de seguridad por si de despistados usamos esto fuera del Provider.
    if (context === undefined) {
        throw new Error("Ey, te olvidaste de poner el ThemeProvider alrededor de tu app. Este hook solo funciona adentro.");
    }
    
    return context;
}

"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

interface ThemeContextType {
    dark: boolean;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [dark, setDark] = useState<boolean>(true);

    // Leer preferencia guardada al montar
    useEffect(() => {
        const saved = localStorage.getItem("theme");
        if (saved === "light") {
            setDark(false);
            document.documentElement.classList.remove("dark");
        } else {
            setDark(true);
            document.documentElement.classList.add("dark");
        }
    }, []);

    // Aplicar clase al elemento raíz cuando cambia el estado
    useEffect(() => {
        if (dark) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
        localStorage.setItem("theme", dark ? "dark" : "light");
    }, [dark]);

    const toggleTheme = () => setDark((prev) => !prev);

    return (
        <ThemeContext.Provider value={{ dark, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
}

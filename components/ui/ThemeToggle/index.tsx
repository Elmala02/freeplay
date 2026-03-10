"use client";

import React from 'react';
import { useTheme } from '@/hooks/useTheme';


/**
 * ─────────────────────────────────────────────
 * Componente ThemeToggle adaptado de CodePen
 * Utiliza el hook useTheme para sincronizar la
 * preferencia del usuario con el resto de la app.
 * ─────────────────────────────────────────────
 */

export const ThemeToggle: React.FC = () => {
    const { dark, toggleTheme } = useTheme();

    return (
        <button
            className={`theme-switcher-button ${dark ? 'dark' : ''}`}
            onClick={toggleTheme}
            aria-label="Cambiar tema"
        >
            <div className="sun-moon" />

            {/* Contenedor de nubes (que se convierten en estrellas en modo noche) */}
            <div className="cloud-star-container">
                <div className="cloud c1" />
                <div className="cloud c2" />
                <div className="cloud c3" />

                {/* Estrellas extras estáticas solo visibles de noche */}
                <div className="star-extra s1" />
                <div className="star-extra s2" />
            </div>
        </button>
    );
};

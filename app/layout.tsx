import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import PillNav from "@/components/navigation/PillNav";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

// ─────────────────────────────────────────────
// Fuentes


// ─────────────────────────────────────────────

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ─────────────────────────────────────────────
// Metadata SEO
// ─────────────────────────────────────────────

export const metadata: Metadata = {
  title: {
    default: "FreePlay Hub — Juegos Free to Play",
    template: "%s | FreePlay Hub",
  },
  description:
    "Descubre los mejores juegos gratuitos en PC y navegador. Filtra por género, plataforma y fecha de lanzamiento.",
};

// ─────────────────────────────────────────────
// Root Layout
// ─────────────────────────────────────────────

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <PillNav
            logo="/images/LogoFree.png"
            logoAlt="FreePlay Hub Logo"
            items={[
              { label: "Home", href: "/" },
              { label: "Juegos", href: "/games" },
            ]}
            activeHref="/"
            className="custom-nav"
            ease="power2.easeOut"
            baseColor="transparent"
            pillColor="#ffffff"
            hoveredPillTextColor="#ffffff"
            pillTextColor="#000000"
            initialLoadAnimation={false}
          />

          {/* 
            Botón de Tema (Responsivo)
            - En móviles (Android/iOS): se sitúa abajo a la derecha (bottom-6 right-6) y un poco más pequeño (scale-90) para no tapar el menú 'hamburguesa'.
            - En PC (md:): se sitúa arriba a la derecha (md:top-6 md:bottom-auto md:right-6).
            - z-[9999]: Asegura que siempre esté por encima de todo (PillNav usa z-[1000]) para que reciba 'taps'.
          */}
          <div className="fixed bottom-6 right-6 md:top-6 md:bottom-auto md:right-6 z-[9999] scale-90 md:scale-100 origin-bottom-right md:origin-top-right shadow-2xl rounded-full">
            <ThemeToggle />
          </div>

          {children}
        </ThemeProvider>
      </body>

    </html>
  );
}

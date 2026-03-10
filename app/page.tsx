"use client";

import { Button } from "@/components/ui/Button";
import Hyperspeed from "@/components/ui/Backgrounds/Hyperspeed";
import Link from "next/link";
import { useTheme } from "@/hooks/useTheme";

// ─────────────────────────────────────────────
// Home — página principal con fondo Hyperspeed
// ─────────────────────────────────────────────

export default function Home() {
  const { dark } = useTheme();

  return (
    <main className="relative min-h-[90vh] flex flex-col items-center justify-center p-8 text-center overflow-hidden">
      {/* Fondo Animado de Hyperspeed */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-60">
        <Hyperspeed
          effectOptions={{
            distortion: 'turbulentDistortion',
            length: 400,
            roadWidth: 10,
            islandWidth: 2,
            lanesPerRoad: 3,
            fov: 90,
            fovSpeedUp: 150,
            speedUp: 2,
            carLightsFade: 0.4,
            totalSideLightSticks: 20,
            lightPairsPerRoadWay: 50,
            shoulderLinesWidthPercentage: 0.05,
            brokenLinesWidthPercentage: 0.1,
            brokenLinesLengthPercentage: 0.5,
            lightStickWidth: [0.12, 0.5],
            lightStickHeight: [1.3, 1.7],
            movingAwaySpeed: [60, 80],
            movingCloserSpeed: [-120, -160],
            carLightsLength: [400 * 0.03, 400 * 0.15],
            carLightsRadius: [0.05, 0.14],
            carWidthPercentage: [0.3, 0.5],
            carShiftX: [-0.8, 0.8],
            carFloorSeparation: [0, 2],
            colors: {
              roadColor: dark ? 0x080808 : 0xe2e8f0,
              islandColor: dark ? 0x0a0a0a : 0xf1f5f9,
              background: dark ? 0x000000 : 0xf8fafc,
              shoulderLines: dark ? 0xffffff : 0x2563eb,
              brokenLines: dark ? 0xffffff : 0x2563eb,
              leftCars: dark ? [0xff1493, 0x800080, 0xff00ff] : [0x2563eb, 0x3b82f6, 0x60a5fa],
              rightCars: dark ? [0x00ced1, 0x1e90ff, 0x0000ff] : [0x9333ea, 0xa855f7, 0xc084fc],
              sticks: dark ? 0x00ced1 : 0x2563eb
            }
          }}
        />
      </div>


      {/* Overlay para legibilidad si es necesario */}
      <div className="absolute inset-0 bg-background/20 pointer-events-none" />

      {/* Contenido Principal */}
      <div className="relative z-10 space-y-12 flex flex-col items-center max-w-5xl mx-auto">
        <div className="space-y-6">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter bg-gradient-to-b from-foreground via-foreground/90 to-primary/80 bg-clip-text text-transparent drop-shadow-sm leading-tight">
            Descubre tu próxima <br /> aventura gratis
          </h1>
          <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            La base de datos definitiva con cientos de títulos <br className="hidden md:block" />
            para PC y navegador. Sin costos, solo diversión.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-5">
          <Link href="/games">
            <Button size="lg" className="rounded-full px-12 h-14 text-lg shadow-xl shadow-primary/20">
              Explorar Catálogo
            </Button>
          </Link>
          <Link href="https://www.freetogame.com/" target="_blank">
            <Button variant="secondary" size="lg" className="rounded-full px-12 h-14 text-lg backdrop-blur-md bg-background/30 border-border/50">
              Saber más
            </Button>
          </Link>
        </div>

        <div className="pt-20 grid grid-cols-2 md:grid-cols-4 gap-12 w-full">
          <div className="flex flex-col items-center">
            <span className="text-4xl font-black text-foreground">300+</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold mt-1">Juegos</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl font-black text-foreground">50+</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold mt-1">Géneros</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl font-black text-foreground">Daily</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold mt-1">Novedades</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl font-black text-foreground">100%</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold mt-1">Gratis</span>
          </div>
        </div>
      </div>

    </main>
  );
}

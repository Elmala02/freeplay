import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Acá armamos la receta de nuestros botones usando CVA (class-variance-authority).
// Es como tener una base genérica (flex, texto centrado) y encima de eso 
// le vamos tirando modificadores para color, forma y tamaño sin ensuciar el código.
const buttonVariants = cva(
    // Estilos base que aplican a TODOS los botones sí o sí.
    "inline-flex items-center justify-center rounded-xl transition-all active:scale-95 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
    {
        variants: {
            // Variante: El look del botón
            variant: {
                primary: "bg-primary text-primary-foreground hover:opacity-90 shadow-md",
                secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border backdrop-blur-md",
                ghost: "bg-transparent hover:bg-muted text-foreground/80 hover:text-foreground", // Botón invisible hasta que pasas encima
                danger: "bg-red-600 hover:bg-red-700 text-white", // Para cuando alguien se manda una macana o borra algo
                outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
            },
            // Variante: Que tan grandote es
            size: {
                sm: "h-9 px-3 text-sm", // Para cosas chiquitas como badges
                md: "h-11 px-5 py-2.5", // El estándar de toda la vida
                lg: "h-14 px-8 text-lg font-semibold", // Giant button alert 
                icon: "h-10 w-10", // Botones cuadraditos ideales para meterle un ícono
            },
        },
        // Si llamas a <Button /> "pelado", le mete esto por default para que no se rompa
        defaultVariants: {
            variant: "primary",
            size: "md",
        },
    }
);

// Con esto le decimos a TypeScript que nuestro componente herede TODO
// lo normal de un botón en HTML (type, onClick, form), más las variantes que armamos arriba.
export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    // Este asChild es por si necesitamos usar librerías de slotting a futuro (ej con Radix).
    asChild?: boolean;
}

// Usamos forwardRef. ¿Para qué? Por si en algún momento necesitamos pasarle
// una ref directa al DOM del botón (común si lo metes adentro de librerías de animación de Scroll).
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, ...props }, ref) => {
        return (
            <button
                // Metemos nuestro merge mágico de clases cn() para poder pasarle 
                // clases extras por props sin sobreescribir las que ya traía el variant.
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        );
    }
);

// Solo por purismo, para que en las DevTools de React no te salga un nombre feo en el componente.
Button.displayName = "Button";

export { Button, buttonVariants };

import { cn } from "@/lib/utils";

interface BadgeProps {
    children: React.ReactNode;
    variant?: "primary" | "secondary" | "outline" | "default";
    className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
    const variants = {
        default: "bg-gray-700 text-gray-100",
        primary: "bg-blue-600 text-white",
        secondary: "bg-green-600 text-white",
        outline: "border border-gray-600 text-gray-300",
    };

    return (
        <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-medium", variants[variant], className)}>
            {children}
        </span>
    );
}

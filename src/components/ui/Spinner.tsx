
import type { HTMLAttributes } from "react";

type SpinnerSize = "sm" | "md" | "lg" | "xl";
type SpinnerVariant = "primary" | "secondary" | "white";

interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
    size?: SpinnerSize;
    variant?: SpinnerVariant;
    label?: string;
    showLabel?: boolean;
}

const sizeStyles: Record<SpinnerSize, string> = {
    sm: "h-4 w-4 border-2",
    md: "h-6 w-6 border-2",
    lg: "h-10 w-10 border-4",
    xl: "h-14 w-14 border-4",
};

const variantStyles: Record<SpinnerVariant, string> = {
    primary: "border-primary/20 border-t-primary",
    secondary: "border-secondary/20 border-t-secondary",
    white: "border-white/30 border-t-white",
};

export default function Spinner({
    size = "md",
    variant = "primary",
    label = "Loading",
    showLabel = false,
    className = "",
    ...props
}: SpinnerProps) {
    return (
        <span
            role="status"
            className={`inline-flex items-center gap-2 ${className}`}
            {...props}
        >
            <span
                aria-hidden="true"
                className={`
                    inline-block shrink-0 rounded-full
                    motion-safe:animate-spin
                    ${sizeStyles[size]}
                    ${variantStyles[variant]}
                `}
            />

            <span className={showLabel ? "text-sm" : "sr-only"}>
                {label}
            </span>
        </span>
    );
}

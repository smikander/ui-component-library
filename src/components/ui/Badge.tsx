
import type { HTMLAttributes, ReactNode } from "react";

type BadgeVariant =
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "danger"
    | "neutral";

type BadgeSize = "sm" | "md" | "lg";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    children: ReactNode;
    variant?: BadgeVariant;
    size?: BadgeSize;
}

const variantStyles: Record<BadgeVariant, string> = {
    primary: "bg-primary text-white",
    secondary: "bg-primary/15 text-primary",
    success: "bg-green-100 text-green-800",
    warning: "bg-amber-100 text-amber-800",
    danger: "bg-red-100 text-red-800",
    neutral: "bg-gray-100 text-gray-700",
};

const sizeStyles: Record<BadgeSize, string> = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
    lg: "px-4 py-1.5 text-base",
};

export default function Badge({
    children,
    variant = "primary",
    size = "md",
    className = "",
    ...props
}: BadgeProps) {
    return (
        <span
            className={`
                inline-flex items-center rounded-full font-medium
                ${variantStyles[variant]}
                ${sizeStyles[size]}
                ${className}
            `}
            {...props}
        >
            {children}
        </span>
    );
}

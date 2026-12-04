import type { ReactNode, ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: ButtonVariant;
    size?: ButtonSize;
}

const variantStyles: Record<ButtonVariant, string> = {
    primary: "bg-primary text-white hover:bg-secondary",
    secondary: "bg-secondary text-white hover:bg-primary",
    outline: "border border-primary text-primary hover:bg-primary hover:text-white",
    ghost: "text-primary hover:bg-primary/10",
    danger: "bg-red-700 text-white hover:bg-red-800",
};
const sizeStyles: Record<ButtonSize, string> = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
}

export default function Button({
    children,
    disabled = false,
    variant = "primary",
    size = "md",
    type = "button",
    className = "",
    ...props
}: ButtonProps) {
    return (
        <button
            {...props}
            type={type}
            disabled={disabled}
            className={`
            rounded-lg
            font-medium
            transition-colors
            disabled:opacity-50
            disabled:cursor-not-allowed
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-primary
            ${variantStyles[variant]}
            ${sizeStyles[size]}
            ${className}
        `}
        >
            {children}
        </button>
    );
}

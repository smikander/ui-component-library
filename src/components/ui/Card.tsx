
import type { HTMLAttributes } from "react";

type CardVariant = "outlined" | "elevated" | "filled";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: CardVariant;
}

const variantStyles: Record<CardVariant, string> = {
    outlined: "border border-primary/20 bg-white",
    elevated: "bg-white shadow-md",
    filled: "bg-soft",
};

export default function Card({
    variant = "outlined",
    className = "",
    children,
    ...props
}: CardProps) {
    return (
        <div
            className={`
                flex flex-col rounded-xl text-ink
                ${variantStyles[variant]}
                ${className}
            `}
            {...props}
        >
            {children}
        </div>
    );
}

export function CardHeader({
    className = "",
    ...props
}: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={`flex flex-col gap-1 p-6 ${className}`}
            {...props}
        />
    );
}

export function CardTitle({
    className = "",
    ...props
}: HTMLAttributes<HTMLHeadingElement>) {
    return (
        <h2
            className={`text-lg font-semibold text-primary ${className}`}
            {...props}
        />
    );
}

export function CardDescription({
    className = "",
    ...props
}: HTMLAttributes<HTMLParagraphElement>) {
    return (
        <p
            className={`text-sm text-ink/75 ${className}`}
            {...props}
        />
    );
}

export function CardContent({
    className = "",
    ...props
}: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={`px-6 pb-6 ${className}`}
            {...props}
        />
    );
}

export function CardFooter({
    className = "",
    ...props
}: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={`
                mt-auto flex flex-wrap items-center gap-2
                border-t border-primary/10 px-6 py-4
                ${className}
            `}
            {...props}
        />
    );
}

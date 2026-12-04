
import type { HTMLAttributes } from "react";

type ProgressBarVariant =
    | "primary"
    | "success"
    | "warning"
    | "danger";

type ProgressBarSize = "sm" | "md" | "lg";

interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
    value: number;
    max?: number;
    variant?: ProgressBarVariant;
    size?: ProgressBarSize;
    showLabel?: boolean;
    label?: string;
}

const variantStyles: Record<ProgressBarVariant, string> = {
    primary: "bg-primary",
    success: "bg-green-600",
    warning: "bg-amber-500",
    danger: "bg-red-600",
};

const sizeStyles: Record<ProgressBarSize, string> = {
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-4",
};

export default function ProgressBar({
    value,
    max = 100,
    variant = "primary",
    size = "md",
    showLabel = false,
    label = "Progress",
    className = "",
    ...props
}: ProgressBarProps) {
    const safeMax = Number.isFinite(max) && max > 0 ? max : 100;

    const safeValue = Number.isFinite(value)
        ? Math.min(Math.max(value, 0), safeMax)
        : 0;

    const percentage = (safeValue / safeMax) * 100;

    return (
        <div className={`w-full ${className}`} {...props}>
            {showLabel && (
                <div className="mb-1 flex justify-between text-sm text-ink">
                    <span>{label}</span>
                    <span>{Math.round(percentage)}%</span>
                </div>
            )}

            <div
                role="progressbar"
                aria-label={label}
                aria-valuemin={0}
                aria-valuemax={safeMax}
                aria-valuenow={safeValue}
                className={`
                    w-full overflow-hidden rounded-full bg-primary/10
                    ${sizeStyles[size]}
                `}
            >
                <div
                    className={`
                        h-full rounded-full transition-all duration-300
                        motion-reduce:transition-none
                        ${variantStyles[variant]}
                    `}
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
}

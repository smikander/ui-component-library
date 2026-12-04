
import type { HTMLAttributes } from "react";

type SkeletonVariant = "text" | "rectangle" | "circle";

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
    variant?: SkeletonVariant;
    width?: string | number;
    height?: string | number;
    animated?: boolean;
}

const variantStyles: Record<SkeletonVariant, string> = {
    text: "rounded-md",
    rectangle: "rounded-lg",
    circle: "rounded-full",
};

const defaultDimensions: Record<
    SkeletonVariant,
    { width: string; height: string }
> = {
    text: {
        width: "100%",
        height: "1rem",
    },
    rectangle: {
        width: "100%",
        height: "6rem",
    },
    circle: {
        width: "3rem",
        height: "3rem",
    },
};

export default function Skeleton({
    variant = "text",
    width,
    height,
    animated = true,
    className = "",
    style,
    ...props
}: SkeletonProps) {
    const dimensions = defaultDimensions[variant];

    return (
        <div
            className={`
                shrink-0 bg-primary/10
                ${variantStyles[variant]}
                ${animated ? "motion-safe:animate-pulse" : ""}
                ${className}
            `}
            style={{
                width: width ?? dimensions.width,
                height: height ?? dimensions.height,
                ...style,
            }}
            {...props}
            aria-hidden="true"
        />
    );
}

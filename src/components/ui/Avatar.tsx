
import { useState } from "react";
import type { HTMLAttributes } from "react";

type AvatarSize = "sm" | "md" | "lg" | "xl";
type AvatarShape = "circle" | "square";

interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
    src?: string;
    name?: string;
    size?: AvatarSize;
    shape?: AvatarShape;
}

const sizeStyles: Record<AvatarSize, string> = {
    sm: "h-7 w-7 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-14 w-14 text-lg",
    xl: "h-20 w-20 text-xl",
};

const shapeStyles: Record<AvatarShape, string> = {
    circle: "rounded-full",
    square: "rounded-lg",
};

function getInitials(name?: string): string {
    if (!name?.trim()) {
        return "?";
    }

    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => Array.from(part)[0].toUpperCase())
        .join("");
}

export default function Avatar({
    src,
    name,
    size = "md",
    shape = "circle",
    className = "",
    ...props
}: AvatarProps) {
    const [failedSrc, setFailedSrc] = useState<string | null>(null);

    const showImage = Boolean(src && failedSrc !== src);
    const accessibleName = name?.trim() || "User avatar";

    return (
        <span
            role="img"
            aria-label={accessibleName}
            className={`
                inline-flex shrink-0 items-center justify-center
                overflow-hidden bg-primary/15 font-semibold text-primary
                ${sizeStyles[size]}
                ${shapeStyles[shape]}
                ${className}
            `}
            {...props}
        >
            {showImage ? (
                <img
                    src={src}
                    alt=""
                    className="h-full w-full object-cover"
                    onError={() => setFailedSrc(src ?? null)}
                />
            ) : (
                <span aria-hidden="true">
                    {getInitials(name)}
                </span>
            )}
        </span>
    );
}


import { useEffect, useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";

import { AlertIcon } from "./Alert";
import type { AlertVariant } from "./Alert";

interface ToastProps extends HTMLAttributes<HTMLDivElement> {
    variant?: AlertVariant;
    title?: string;
    children: ReactNode;
    duration?: number;
    onDismiss?: () => void;
}

const variantStyles: Record<AlertVariant, string> = {
    info: "border-l-blue-600 text-blue-700",
    success: "border-l-green-600 text-green-700",
    warning: "border-l-amber-600 text-amber-700",
    error: "border-l-red-600 text-red-700",
};

export default function Toast({
    variant = "info",
    title,
    children,
    duration = 5000,
    onDismiss,
    className = "",
    onMouseEnter,
    onMouseLeave,
    onFocus,
    onBlur,
    ...props
}: ToastProps) {
    const [dismissed, setDismissed] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);

    const paused = hovered || focused;

    useEffect(() => {
        if (
            dismissed ||
            paused ||
            !Number.isFinite(duration) ||
            duration <= 0
        ) {
            return;
        }

        const timeoutId = window.setTimeout(() => {
            setDismissed(true);
            onDismiss?.();
        }, duration);

        return () => {
            window.clearTimeout(timeoutId);
        };
    }, [duration, dismissed, paused, onDismiss]);

    function handleDismiss() {
        setDismissed(true);
        onDismiss?.();
    }

    if (dismissed) {
        return null;
    }

    return (
        <div
            role={variant === "error" ? "alert" : "status"}
            {...props}
            onMouseEnter={(event) => {
                setHovered(true);
                onMouseEnter?.(event);
            }}
            onMouseLeave={(event) => {
                setHovered(false);
                onMouseLeave?.(event);
            }}
            onFocus={(event) => {
                setFocused(true);
                onFocus?.(event);
            }}
            onBlur={(event) => {
                if (
                    !event.currentTarget.contains(
                        event.relatedTarget
                    )
                ) {
                    setFocused(false);
                }

                onBlur?.(event);
            }}
            className={`
                flex w-full max-w-sm items-start gap-3
                rounded-lg border border-gray-200
                border-l-4 bg-white p-4 shadow-lg
                ${variantStyles[variant]}
                ${className}
            `}
        >
            <AlertIcon variant={variant} />

            <div className="min-w-0 flex-1 text-ink">
                {title && (
                    <p className="mb-1 font-semibold">
                        {title}
                    </p>
                )}

                <div className="text-sm">
                    {children}
                </div>
            </div>

            <button
                type="button"
                aria-label="Dismiss notification"
                onClick={handleDismiss}
                className="
                    shrink-0 rounded p-1 text-ink
                    hover:bg-primary/10
                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    focus-visible:outline-primary
                "
            >
                <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="h-4 w-4"
                >
                    <path d="m6 6 12 12M18 6 6 18" />
                </svg>
            </button>
        </div>
    );
}

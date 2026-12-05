
import { useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";

export type AlertVariant =
    | "info"
    | "success"
    | "warning"
    | "error";

interface AlertProps extends HTMLAttributes<HTMLDivElement> {
    variant?: AlertVariant;
    title?: string;
    children: ReactNode;
    dismissible?: boolean;
    onDismiss?: () => void;
    showIcon?: boolean;
}

const variantStyles: Record<AlertVariant, string> = {
    info: "border-blue-200 bg-blue-50 text-blue-900",
    success: "border-green-200 bg-green-50 text-green-900",
    warning: "border-amber-200 bg-amber-50 text-amber-900",
    error: "border-red-200 bg-red-50 text-red-900",
};

const iconPaths: Record<AlertVariant, ReactNode> = {
    info: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 11v5M12 8h.01" />
        </>
    ),
    success: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="m8 12 3 3 5-6" />
        </>
    ),
    warning: (
        <>
            <path d="M12 3 2 21h20L12 3Z" />
            <path d="M12 9v5M12 17h.01" />
        </>
    ),
    error: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v5M12 16h.01" />
        </>
    ),
};

export function AlertIcon({
    variant,
}: {
    variant: AlertVariant;
}) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5 shrink-0"
        >
            {iconPaths[variant]}
        </svg>
    );
}

export default function Alert({
    variant = "info",
    title,
    children,
    dismissible = false,
    onDismiss,
    showIcon = true,
    className = "",
    ...props
}: AlertProps) {
    const [dismissed, setDismissed] = useState(false);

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
            className={`
                flex items-start gap-3
                rounded-lg border p-4
                ${variantStyles[variant]}
                ${className}
            `}
        >
            {showIcon && <AlertIcon variant={variant} />}

            <div className="min-w-0 flex-1">
                {title && (
                    <p className="mb-1 font-semibold">
                        {title}
                    </p>
                )}

                <div className="text-sm">
                    {children}
                </div>
            </div>

            {dismissible && (
                <button
                    type="button"
                    aria-label="Dismiss alert"
                    onClick={handleDismiss}
                    className="
                        shrink-0 rounded p-1
                        hover:bg-black/5
                        focus-visible:outline-2
                        focus-visible:outline-offset-2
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
            )}
        </div>
    );
}

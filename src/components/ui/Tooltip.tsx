
import {
    cloneElement,
    useEffect,
    useId,
    useState,
} from "react";

import type {
    ReactElement,
    ReactNode,
} from "react";

type TooltipPlacement =
    | "top"
    | "bottom"
    | "left"
    | "right";

interface TooltipProps {
    content: ReactNode;
    children: ReactElement<{
        "aria-describedby"?: string;
    }>;
    placement?: TooltipPlacement;
    delay?: number;
    disabled?: boolean;
    className?: string;
}

const placementStyles: Record<TooltipPlacement, string> = {
    top: "bottom-full left-1/2 -translate-x-1/2 pb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 pt-2",
    left: "right-full top-1/2 -translate-y-1/2 pr-2",
    right: "left-full top-1/2 -translate-y-1/2 pl-2",
};

const arrowStyles: Record<TooltipPlacement, string> = {
    top: "bottom-1 left-1/2 -translate-x-1/2",
    bottom: "top-1 left-1/2 -translate-x-1/2",
    left: "right-1 top-1/2 -translate-y-1/2",
    right: "left-1 top-1/2 -translate-y-1/2",
};

export default function Tooltip({
    content,
    children,
    placement = "top",
    delay = 300,
    disabled = false,
    className = "",
}: TooltipProps) {
    const tooltipId = useId();

    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const [dismissed, setDismissed] = useState(false);
    const [delayElapsed, setDelayElapsed] = useState(false);

    const active = hovered || focused;

    const visible =
        !disabled &&
        !dismissed &&
        active &&
        (delay <= 0 || delayElapsed);

    useEffect(() => {
        if (!active || disabled || dismissed || delay <= 0) {
            return;
        }

        const timeoutId = window.setTimeout(() => {
            setDelayElapsed(true);
        }, delay);

        return () => {
            window.clearTimeout(timeoutId);
        };
    }, [active, disabled, dismissed, delay]);

    useEffect(() => {
        if (!visible) {
            return;
        }

        function handleEscape(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setDismissed(true);
                setDelayElapsed(false);
            }
        }

        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener(
                "keydown",
                handleEscape
            );
        };
    }, [visible]);

    const descriptionIds = [
        children.props["aria-describedby"],
        !disabled ? tooltipId : undefined,
    ]
        .filter(Boolean)
        .join(" ") || undefined;

    return (
        <span
            className="relative inline-flex"
            onMouseEnter={() => {
                if (!focused) {
                    setDismissed(false);
                }

                setHovered(true);
            }}
            onMouseLeave={() => {
                setHovered(false);

                if (!focused) {
                    setDelayElapsed(false);
                    setDismissed(false);
                }
            }}
            onFocus={() => {
                if (!hovered) {
                    setDismissed(false);
                }

                setFocused(true);
            }}
            onBlur={(event) => {
                if (
                    !event.currentTarget.contains(
                        event.relatedTarget
                    )
                ) {
                    setFocused(false);

                    if (!hovered) {
                        setDelayElapsed(false);
                        setDismissed(false);
                    }
                }
            }}
        >
            {cloneElement(children, {
                "aria-describedby": descriptionIds,
            })}

            {!disabled && (
                <span
                    id={tooltipId}
                    role="tooltip"
                    className={`
                        absolute z-50 w-max max-w-xs
                        ${placementStyles[placement]}
                        ${visible ? "" : "sr-only"}
                    `}
                >
                    <span
                        className={`
                            relative block rounded-md
                            bg-primary px-3 py-2
                            text-sm text-white shadow-md
                            ${className}
                        `}
                    >
                        {content}
                    </span>

                    <span
                        aria-hidden="true"
                        className={`
                            absolute h-2 w-2
                            rotate-45 bg-primary
                            ${arrowStyles[placement]}
                        `}
                    />
                </span>
            )}
        </span>
    );
}

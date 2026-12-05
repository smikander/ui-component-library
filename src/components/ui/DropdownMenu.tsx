
import {
    useEffect,
    useId,
    useRef,
    useState,
} from "react";

import type {
    KeyboardEvent,
    ReactNode,
} from "react";

export interface DropdownMenuItem {
    value: string;
    label: ReactNode;
    icon?: ReactNode;
    disabled?: boolean;
    variant?: "default" | "danger";
    separatorBefore?: boolean;
    onSelect?: () => void;
}

interface DropdownMenuProps {
    items: DropdownMenuItem[];
    label?: ReactNode;
    align?: "left" | "right";
    disabled?: boolean;
    onSelect?: (value: string) => void;
    className?: string;
}

export default function DropdownMenu({
    items,
    label = "Actions",
    align = "right",
    disabled = false,
    onSelect,
    className = "",
}: DropdownMenuProps) {
    const id = useId();

    const [open, setOpen] = useState(false);

    const rootRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);

    const itemRefs = useRef<
        (HTMLButtonElement | null)[]
    >([]);

    const initialFocus = useRef<"first" | "last">("first");

    const visible = open && !disabled;

    function closeMenu(restoreFocus = false) {
        setOpen(false);

        if (restoreFocus) {
            triggerRef.current?.focus();
        }
    }

    function openMenu(position: "first" | "last" = "first") {
        if (disabled) {
            return;
        }

        initialFocus.current = position;
        setOpen(true);
    }

    useEffect(() => {
        if (!visible) {
            return;
        }

        const enabledItems = itemRefs.current.filter(
            (item): item is HTMLButtonElement =>
                item !== null && !item.disabled
        );

        const target =
            initialFocus.current === "last"
                ? enabledItems[enabledItems.length - 1]
                : enabledItems[0];

        target?.focus();

        function handleOutsideClick(event: PointerEvent) {
            if (
                event.target instanceof Node &&
                !rootRef.current?.contains(event.target)
            ) {
                setOpen(false);
            }
        }

        document.addEventListener(
            "pointerdown",
            handleOutsideClick
        );

        return () => {
            document.removeEventListener(
                "pointerdown",
                handleOutsideClick
            );
        };
    }, [visible]);

    function handleTriggerKeyDown(
        event: KeyboardEvent<HTMLButtonElement>
    ) {
        switch (event.key) {
            case "ArrowDown":
                event.preventDefault();
                openMenu("first");
                break;

            case "ArrowUp":
                event.preventDefault();
                openMenu("last");
                break;

            case "Escape":
                closeMenu(true);
                break;
        }
    }

    function handleMenuKeyDown(
        event: KeyboardEvent<HTMLDivElement>
    ) {
        if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            closeMenu(true);
            return;
        }

        if (event.key === "Tab") {
            closeMenu(true);
            return;
        }

        const enabledItems = itemRefs.current.filter(
            (item): item is HTMLButtonElement =>
                item !== null && !item.disabled
        );

        if (enabledItems.length === 0) {
            return;
        }

        const currentIndex = enabledItems.findIndex(
            (item) => item === document.activeElement
        );

        let nextIndex: number;

        switch (event.key) {
            case "ArrowDown":
                nextIndex =
                    (currentIndex + 1) %
                    enabledItems.length;
                break;

            case "ArrowUp":
                nextIndex =
                    currentIndex <= 0
                        ? enabledItems.length - 1
                        : currentIndex - 1;
                break;

            case "Home":
                nextIndex = 0;
                break;

            case "End":
                nextIndex = enabledItems.length - 1;
                break;

            default:
                return;
        }

        event.preventDefault();
        enabledItems[nextIndex]?.focus();
    }

    function selectItem(item: DropdownMenuItem) {
        if (item.disabled) {
            return;
        }

        closeMenu(true);

        item.onSelect?.();
        onSelect?.(item.value);
    }

    return (
        <div
            ref={rootRef}
            className={`relative inline-block ${className}`}
            onBlur={(event) => {
                if (
                    !event.currentTarget.contains(
                        event.relatedTarget
                    )
                ) {
                    setOpen(false);
                }
            }}
        >
            <button
                ref={triggerRef}
                id={`${id}-trigger`}
                type="button"
                aria-haspopup="menu"
                aria-expanded={visible}
                aria-controls={visible ? `${id}-menu` : undefined}
                disabled={disabled}
                onClick={() => {
                    if (visible) {
                        closeMenu();
                    } else {
                        openMenu();
                    }
                }}
                onKeyDown={handleTriggerKeyDown}
                className="
                    inline-flex items-center gap-2
                    rounded-lg border border-primary/30
                    bg-white px-4 py-2
                    font-medium text-primary
                    enabled:hover:bg-soft
                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    focus-visible:outline-primary
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                "
            >
                {label}

                <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                >
                    <path d="m6 9 6 6 6-6" />
                </svg>
            </button>

            {visible && (
                <div
                    id={`${id}-menu`}
                    role="menu"
                    aria-labelledby={`${id}-trigger`}
                    onKeyDown={handleMenuKeyDown}
                    className={`
                        absolute top-full z-40 mt-2
                        min-w-48 rounded-lg
                        border border-primary/15
                        bg-white p-1 shadow-lg
                        ${align === "right" ? "right-0" : "left-0"}
                    `}
                >
                    {items.map((item, index) => (
                        <div key={item.value} role="none">
                            {item.separatorBefore && (
                                <div
                                    role="separator"
                                    className="
                                        my-1 border-t
                                        border-primary/10
                                    "
                                />
                            )}

                            <button
                                ref={(element) => {
                                    itemRefs.current[index] =
                                        element;
                                }}
                                type="button"
                                role="menuitem"
                                tabIndex={-1}
                                disabled={item.disabled}
                                onClick={() => selectItem(item)}
                                className={`
                                    flex w-full items-center gap-3
                                    rounded-md px-3 py-2
                                    text-left text-sm
                                    focus-visible:outline-none
                                    focus-visible:ring-2
                                    focus-visible:ring-inset
                                    focus-visible:ring-primary
                                    enabled:hover:bg-primary/10
                                    disabled:cursor-not-allowed
                                    disabled:opacity-50
                                    ${
                                        item.variant === "danger"
                                            ? "text-red-700"
                                            : "text-ink"
                                    }
                                `}
                            >
                                {item.icon && (
                                    <span aria-hidden="true">
                                        {item.icon}
                                    </span>
                                )}

                                {item.label}
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

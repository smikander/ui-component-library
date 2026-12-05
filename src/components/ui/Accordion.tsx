
import { useId, useRef, useState } from "react";
import type {
    HTMLAttributes,
    KeyboardEvent,
    ReactNode,
} from "react";

export interface AccordionItem {
    value: string;
    title: ReactNode;
    content: ReactNode;
    disabled?: boolean;
}

type AccordionMode = "single" | "multiple";
type AccordionVariant = "bordered" | "separated";
type HeadingLevel = 2 | 3 | 4 | 5 | 6;

interface AccordionProps
    extends Omit<
        HTMLAttributes<HTMLDivElement>,
        "onChange" | "defaultValue" | "children"
    > {
    items: AccordionItem[];
    mode?: AccordionMode;
    variant?: AccordionVariant;
    value?: string[];
    defaultValue?: string[];
    onChange?: (value: string[]) => void;
    collapsible?: boolean;
    headingLevel?: HeadingLevel;
}

export default function Accordion({
    items,
    mode = "single",
    variant = "bordered",
    value,
    defaultValue = [],
    onChange,
    collapsible = true,
    headingLevel = 3,
    className = "",
    ...props
}: AccordionProps) {
    const id = useId();

    const headerRefs = useRef<
        (HTMLButtonElement | null)[]
    >([]);

    const [internalValue, setInternalValue] =
        useState<string[]>(defaultValue);

    const requestedValues = value ?? internalValue;

    const validValues = [
        ...new Set(
            requestedValues.filter((selectedValue) =>
                items.some(
                    (item) =>
                        item.value === selectedValue &&
                        !item.disabled
                )
            )
        ),
    ];

    const firstEnabled = items.find(
        (item) => !item.disabled
    )?.value;

    let openValues =
        mode === "single"
            ? validValues.slice(0, 1)
            : validValues;

    if (
        !collapsible &&
        openValues.length === 0 &&
        firstEnabled !== undefined
    ) {
        openValues = [firstEnabled];
    }

    const Heading = `h${headingLevel}` as const;

    function toggleItem(itemValue: string) {
        const item = items.find(
            (entry) => entry.value === itemValue
        );

        if (!item || item.disabled) {
            return;
        }

        const isOpen = openValues.includes(itemValue);

        let nextValues: string[];

        if (isOpen) {
            if (!collapsible && openValues.length === 1) {
                return;
            }

            nextValues = openValues.filter(
                (entry) => entry !== itemValue
            );
        } else {
            nextValues =
                mode === "single"
                    ? [itemValue]
                    : [...openValues, itemValue];
        }

        if (value === undefined) {
            setInternalValue(nextValues);
        }

        onChange?.(nextValues);
    }

    function handleKeyDown(
        event: KeyboardEvent<HTMLButtonElement>,
        currentIndex: number
    ) {
        const enabledIndices = items
            .map((item, index) =>
                item.disabled ? -1 : index
            )
            .filter((index) => index !== -1);

        if (enabledIndices.length === 0) {
            return;
        }

        const currentPosition =
            enabledIndices.indexOf(currentIndex);

        let nextIndex: number;

        switch (event.key) {
            case "ArrowDown":
                nextIndex =
                    enabledIndices[
                        (currentPosition + 1) %
                            enabledIndices.length
                    ];
                break;

            case "ArrowUp":
                nextIndex =
                    enabledIndices[
                        (currentPosition -
                            1 +
                            enabledIndices.length) %
                            enabledIndices.length
                    ];
                break;

            case "Home":
                nextIndex = enabledIndices[0];
                break;

            case "End":
                nextIndex =
                    enabledIndices[
                        enabledIndices.length - 1
                    ];
                break;

            default:
                return;
        }

        event.preventDefault();
        headerRefs.current[nextIndex]?.focus();
    }

    return (
        <div
            {...props}
            className={`
                ${
                    variant === "bordered"
                        ? "divide-y divide-primary/20 rounded-lg border border-primary/20"
                        : "flex flex-col gap-3"
                }
                ${className}
            `}
        >
            {items.map((item, index) => {
                const isOpen = openValues.includes(
                    item.value
                );

                const cannotCollapse =
                    isOpen &&
                    !collapsible &&
                    openValues.length === 1;

                const headerId = `${id}-header-${index}`;
                const panelId = `${id}-panel-${index}`;

                return (
                    <div
                        key={item.value}
                        className={`
                            ${
                                variant === "separated"
                                    ? "rounded-lg border border-primary/20"
                                    : ""
                            }
                        `}
                    >
                        <Heading>
                            <button
                                ref={(element) => {
                                    headerRefs.current[index] =
                                        element;
                                }}
                                id={headerId}
                                type="button"
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                aria-disabled={
                                    cannotCollapse || undefined
                                }
                                disabled={item.disabled}
                                onClick={() =>
                                    toggleItem(item.value)
                                }
                                onKeyDown={(event) =>
                                    handleKeyDown(event, index)
                                }
                                className={`
                                    flex w-full items-center
                                    justify-between gap-4
                                    rounded-md px-4 py-3
                                    text-left font-medium
                                    text-primary
                                    transition-colors
                                    enabled:hover:bg-primary/5
                                    focus-visible:outline-2
                                    focus-visible:-outline-offset-2
                                    focus-visible:outline-primary
                                    disabled:cursor-not-allowed
                                    disabled:opacity-50
                                    ${
                                        isOpen
                                            ? "bg-primary/5"
                                            : ""
                                    }
                                `}
                            >
                                <span>{item.title}</span>

                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className={`
                                        h-5 w-5 shrink-0
                                        transition-transform
                                        motion-reduce:transition-none
                                        ${
                                            isOpen
                                                ? "rotate-180"
                                                : ""
                                        }
                                    `}
                                >
                                    <path d="m6 9 6 6 6-6" />
                                </svg>
                            </button>
                        </Heading>

                        <div
                            id={panelId}
                            role="region"
                            aria-labelledby={headerId}
                            hidden={!isOpen}
                            className="px-4 py-3 text-sm text-ink"
                        >
                            {item.content}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

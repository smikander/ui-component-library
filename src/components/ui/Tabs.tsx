
import { useId, useRef, useState } from "react";
import type {
    HTMLAttributes,
    KeyboardEvent,
    ReactNode,
} from "react";

export interface TabItem {
    value: string;
    label: ReactNode;
    content: ReactNode;
    disabled?: boolean;
}

type TabsVariant = "underline" | "pills";
type TabsOrientation = "horizontal" | "vertical";

interface TabsProps
    extends Omit<
        HTMLAttributes<HTMLDivElement>,
        "onChange" | "defaultValue" | "children"
    > {
    items: TabItem[];
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    variant?: TabsVariant;
    orientation?: TabsOrientation;
    label?: string;
}

const variantStyles: Record<
    TabsVariant,
    { active: string; inactive: string }
> = {
    underline: {
        active: "border-primary text-primary",
        inactive:
            "border-transparent text-ink/70 enabled:hover:text-primary",
    },
    pills: {
        active: "bg-primary text-white",
        inactive:
            "text-ink/70 enabled:hover:bg-primary/10",
    },
};

export default function Tabs({
    items,
    value,
    defaultValue,
    onChange,
    variant = "underline",
    orientation = "horizontal",
    label = "Tabs",
    className = "",
    ...props
}: TabsProps) {
    const id = useId();

    const tabRefs = useRef<
        (HTMLButtonElement | null)[]
    >([]);

    const firstEnabled = items.find(
        (item) => !item.disabled
    )?.value;

    const [internalValue, setInternalValue] = useState(
        defaultValue ?? firstEnabled
    );

    const requestedValue = value ?? internalValue;

    const activeValue = items.some(
        (item) =>
            item.value === requestedValue &&
            !item.disabled
    )
        ? requestedValue
        : firstEnabled;

    const vertical = orientation === "vertical";

    function selectTab(nextValue: string) {
        const item = items.find(
            (item) => item.value === nextValue
        );

        if (!item || item.disabled) {
            return;
        }

        if (nextValue === activeValue) {
            return;
        }

        if (value === undefined) {
            setInternalValue(nextValue);
        }

        onChange?.(nextValue);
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

        const nextKey = vertical
            ? "ArrowDown"
            : "ArrowRight";

        const previousKey = vertical
            ? "ArrowUp"
            : "ArrowLeft";

        let nextIndex: number;

        switch (event.key) {
            case nextKey:
                nextIndex =
                    enabledIndices[
                        (currentPosition + 1) %
                            enabledIndices.length
                    ];
                break;

            case previousKey:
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

        selectTab(items[nextIndex].value);
        tabRefs.current[nextIndex]?.focus();
    }

    return (
        <div
            {...props}
            className={`
                flex gap-4
                ${vertical ? "flex-row" : "flex-col"}
                ${className}
            `}
        >
            <div
                role="tablist"
                aria-label={label}
                aria-orientation={orientation}
                className={`
                    flex shrink-0 gap-1
                    ${
                        vertical
                            ? "flex-col"
                            : "flex-row overflow-x-auto"
                    }
                    ${
                        variant === "underline"
                            ? vertical
                                ? "border-r border-primary/20"
                                : "border-b border-primary/20"
                            : "rounded-lg bg-primary/5 p-1"
                    }
                `}
            >
                {items.map((item, index) => {
                    const active =
                        item.value === activeValue;

                    return (
                        <button
                            key={item.value}
                            ref={(element) => {
                                tabRefs.current[index] =
                                    element;
                            }}
                            id={`${id}-tab-${index}`}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            aria-controls={`${id}-panel-${index}`}
                            disabled={item.disabled}
                            tabIndex={active ? 0 : -1}
                            onClick={() =>
                                selectTab(item.value)
                            }
                            onKeyDown={(event) =>
                                handleKeyDown(event, index)
                            }
                            className={`
                                whitespace-nowrap px-4 py-2
                                text-sm font-medium
                                transition-colors
                                focus-visible:outline-2
                                focus-visible:-outline-offset-2
                                focus-visible:outline-primary
                                disabled:cursor-not-allowed
                                disabled:opacity-50
                                ${
                                    variant === "underline"
                                        ? vertical
                                            ? "border-r-2 text-left"
                                            : "border-b-2"
                                        : "rounded-md"
                                }
                                ${
                                    active
                                        ? variantStyles[variant]
                                              .active
                                        : variantStyles[variant]
                                              .inactive
                                }
                            `}
                        >
                            {item.label}
                        </button>
                    );
                })}
            </div>

            <div className="min-w-0 flex-1">
                {items.map((item, index) => (
                    <div
                        key={item.value}
                        id={`${id}-panel-${index}`}
                        role="tabpanel"
                        aria-labelledby={`${id}-tab-${index}`}
                        hidden={item.value !== activeValue}
                        tabIndex={0}
                        className="
                            rounded-md
                            focus-visible:outline-2
                            focus-visible:outline-offset-2
                            focus-visible:outline-primary
                        "
                    >
                        {item.content}
                    </div>
                ))}
            </div>
        </div>
    );
}

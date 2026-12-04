
import { useId } from "react";
import type { InputHTMLAttributes } from "react";

import {
    fieldLabelStyles,
    fieldHelperStyles,
} from "./formStyles";

type SwitchSize = "sm" | "md" | "lg";

interface SwitchProps
    extends Omit<
        InputHTMLAttributes<HTMLInputElement>,
        "type" | "size" | "role"
    > {
    label?: string;
    helperText?: string;
    size?: SwitchSize;
}

const trackSizeStyles: Record<SwitchSize, string> = {
    sm: "h-5 w-9",
    md: "h-6 w-11",
    lg: "h-8 w-14",
};

const thumbSizeStyles: Record<SwitchSize, string> = {
    sm: "h-4 w-4 peer-checked:translate-x-4",
    md: "h-5 w-5 peer-checked:translate-x-5",
    lg: "h-7 w-7 peer-checked:translate-x-6",
};

export default function Switch({
    id,
    label,
    helperText,
    size = "md",
    disabled = false,
    className = "",
    "aria-describedby": describedBy,
    ...props
}: SwitchProps) {
    const generatedId = useId();
    const switchId = id ?? generatedId;
    const helperId = `${switchId}-helper`;

    const descriptionIds = [
        describedBy,
        helperText ? helperId : undefined,
    ]
        .filter(Boolean)
        .join(" ") || undefined;

    return (
        <div className={`flex flex-col gap-1.5 ${className}`}>
            <label
                htmlFor={switchId}
                className={`
                    inline-flex w-fit items-center gap-3
                    ${disabled
                        ? "cursor-not-allowed opacity-50"
                        : "cursor-pointer"}
                `}
            >
                <span className="relative inline-flex shrink-0">
                    <input
                        {...props}
                        id={switchId}
                        type="checkbox"
                        role="switch"
                        disabled={disabled}
                        aria-describedby={descriptionIds}
                        className="peer sr-only"
                    />

                    <span
                        aria-hidden="true"
                        className={`
                            rounded-full bg-gray-300
                            transition-colors
                            peer-checked:bg-primary
                            peer-focus-visible:outline-2
                            peer-focus-visible:outline-offset-2
                            peer-focus-visible:outline-primary
                            motion-reduce:transition-none
                            ${trackSizeStyles[size]}
                        `}
                    />

                    <span
                        aria-hidden="true"
                        className={`
                            pointer-events-none absolute
                            left-0.5 top-0.5
                            rounded-full bg-white shadow-sm
                            transition-transform
                            motion-reduce:transition-none
                            ${thumbSizeStyles[size]}
                        `}
                    />
                </span>

                {label && (
                    <span className={fieldLabelStyles}>
                        {label}
                    </span>
                )}
            </label>

            {helperText && (
                <p id={helperId} className={fieldHelperStyles}>
                    {helperText}
                </p>
            )}
        </div>
    );
}


import { useId } from "react";
import type { SelectHTMLAttributes } from "react";

import {
    fieldBaseStyles,
    fieldSizeStyles,
    fieldStateStyles,
    fieldLabelStyles,
    fieldHelperStyles,
    fieldErrorStyles,
} from "./formStyles";

import type { FieldSize } from "./formStyles";

export interface SelectOption {
    value: string;
    label: string;
    disabled?: boolean;
}

interface SelectProps
    extends Omit<
        SelectHTMLAttributes<HTMLSelectElement>,
        "size" | "children" | "multiple"
    > {
    options: SelectOption[];
    label?: string;
    helperText?: string;
    error?: string;
    placeholder?: string;
    size?: FieldSize;
}

export default function Select({
    id,
    options,
    label,
    helperText,
    error,
    placeholder,
    size = "md",
    required = false,
    className = "",
    value,
    defaultValue,
    "aria-describedby": describedBy,
    "aria-invalid": ariaInvalid,
    ...props
}: SelectProps) {
    const generatedId = useId();
    const selectId = id ?? generatedId;

    const helperId = `${selectId}-helper`;
    const errorId = `${selectId}-error`;

    const descriptionIds = [
        describedBy,
        helperText ? helperId : undefined,
        error ? errorId : undefined,
    ]
        .filter(Boolean)
        .join(" ") || undefined;

    return (
        <div className="flex w-full flex-col gap-1.5">
            {label && (
                <label
                    htmlFor={selectId}
                    className={fieldLabelStyles}
                >
                    {label}

                    {required && (
                        <span
                            className="ml-1 text-red-700"
                            aria-hidden="true"
                        >
                            *
                        </span>
                    )}
                </label>
            )}

            <select
                {...props}
                id={selectId}
                required={required}
                value={value}
                defaultValue={
                    value === undefined
                        ? defaultValue ?? (placeholder ? "" : undefined)
                        : undefined
                }
                aria-invalid={error ? true : ariaInvalid}
                aria-describedby={descriptionIds}
                className={`
                    ${fieldBaseStyles}
                    ${fieldSizeStyles[size]}
                    ${error
                        ? fieldStateStyles.error
                        : fieldStateStyles.default}
                    ${className}
                `}
            >
                {placeholder && (
                    <option value="" disabled={required}>
                        {placeholder}
                    </option>
                )}

                {options.map((option) => (
                    <option
                        key={option.value}
                        value={option.value}
                        disabled={option.disabled}
                    >
                        {option.label}
                    </option>
                ))}
            </select>

            {helperText && (
                <p id={helperId} className={fieldHelperStyles}>
                    {helperText}
                </p>
            )}

            {error && (
                <p id={errorId} className={fieldErrorStyles}>
                    {error}
                </p>
            )}
        </div>
    );
}

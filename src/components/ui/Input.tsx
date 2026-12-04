
import { useId } from "react";
import type { InputHTMLAttributes } from "react";

import {
    fieldBaseStyles,
    fieldSizeStyles,
    fieldStateStyles,
    fieldLabelStyles,
    fieldHelperStyles,
    fieldErrorStyles,
} from "./formStyles";

import type { FieldSize } from "./formStyles";

interface InputProps
    extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
    label?: string;
    helperText?: string;
    error?: string;
    size?: FieldSize;
}

export default function Input({
    id,
    label,
    helperText,
    error,
    size = "md",
    type = "text",
    required = false,
    className = "",
    "aria-describedby": describedBy,
    "aria-invalid": ariaInvalid,
    ...props
}: InputProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    const helperId = `${inputId}-helper`;
    const errorId = `${inputId}-error`;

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
                    htmlFor={inputId}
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

            <input
                {...props}
                id={inputId}
                type={type}
                required={required}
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
            />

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

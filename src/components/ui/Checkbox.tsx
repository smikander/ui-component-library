
import { useEffect, useId, useRef } from "react";
import type { InputHTMLAttributes } from "react";

import {
    fieldLabelStyles,
    fieldHelperStyles,
    fieldErrorStyles,
} from "./formStyles";

interface CheckboxProps
    extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
    label?: string;
    helperText?: string;
    error?: string;
    indeterminate?: boolean;
}

export default function Checkbox({
    id,
    label,
    helperText,
    error,
    indeterminate = false,
    disabled = false,
    required = false,
    className = "",
    "aria-describedby": describedBy,
    "aria-invalid": ariaInvalid,
    ...props
}: CheckboxProps) {
    const generatedId = useId();
    const checkboxId = id ?? generatedId;
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.indeterminate = indeterminate;
        }
    }, [indeterminate]);

    const helperId = `${checkboxId}-helper`;
    const errorId = `${checkboxId}-error`;

    const descriptionIds = [
        describedBy,
        helperText ? helperId : undefined,
        error ? errorId : undefined,
    ]
        .filter(Boolean)
        .join(" ") || undefined;

    return (
        <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
                <input
                    {...props}
                    ref={inputRef}
                    id={checkboxId}
                    type="checkbox"
                    disabled={disabled}
                    required={required}
                    aria-invalid={error ? true : ariaInvalid}
                    aria-describedby={descriptionIds}
                    className={`
                        h-4 w-4 shrink-0 cursor-pointer
                        accent-primary
                        focus-visible:outline-2
                        focus-visible:outline-offset-2
                        focus-visible:outline-primary
                        disabled:cursor-not-allowed
                        disabled:opacity-50
                        ${className}
                    `}
                />

                {label && (
                    <label
                        htmlFor={checkboxId}
                        className={`
                            ${fieldLabelStyles}
                            ${disabled
                                ? "cursor-not-allowed opacity-50"
                                : "cursor-pointer"}
                        `}
                    >
                        {label}

                        {required && (
                            <span
                                aria-hidden="true"
                                className="ml-1 text-red-700"
                            >
                                *
                            </span>
                        )}
                    </label>
                )}
            </div>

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

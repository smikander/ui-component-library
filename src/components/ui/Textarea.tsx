
import { useId } from "react";
import type { TextareaHTMLAttributes } from "react";

import {
    fieldBaseStyles,
    fieldSizeStyles,
    fieldStateStyles,
    fieldLabelStyles,
    fieldHelperStyles,
    fieldErrorStyles,
} from "./formStyles";

import type { FieldSize } from "./formStyles";

type TextareaResize =
    | "none"
    | "vertical"
    | "horizontal"
    | "both";

interface TextareaProps
    extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    helperText?: string;
    error?: string;
    size?: FieldSize;
    resize?: TextareaResize;
}

const resizeStyles: Record<TextareaResize, string> = {
    none: "resize-none",
    vertical: "resize-y",
    horizontal: "resize-x",
    both: "resize",
};

export default function Textarea({
    id,
    label,
    helperText,
    error,
    size = "md",
    resize = "vertical",
    rows = 4,
    required = false,
    className = "",
    "aria-describedby": describedBy,
    "aria-invalid": ariaInvalid,
    ...props
}: TextareaProps) {
    const generatedId = useId();
    const textareaId = id ?? generatedId;

    const helperId = `${textareaId}-helper`;
    const errorId = `${textareaId}-error`;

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
                    htmlFor={textareaId}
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

            <textarea
                {...props}
                id={textareaId}
                rows={rows}
                required={required}
                aria-invalid={error ? true : ariaInvalid}
                aria-describedby={descriptionIds}
                className={`
                    ${fieldBaseStyles}
                    ${fieldSizeStyles[size]}
                    ${resizeStyles[resize]}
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


import { useId } from "react";
import type { FieldsetHTMLAttributes } from "react";

import {
    fieldLabelStyles,
    fieldHelperStyles,
    fieldErrorStyles,
} from "./formStyles";

export interface RadioOption {
    value: string;
    label: string;
    disabled?: boolean;
}

interface RadioGroupProps
    extends Omit<
        FieldsetHTMLAttributes<HTMLFieldSetElement>,
        "onChange" | "defaultValue" | "children"
    > {
    options: RadioOption[];
    label: string;
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    helperText?: string;
    error?: string;
    required?: boolean;
    orientation?: "vertical" | "horizontal";
}

export default function RadioGroup({
    id,
    name,
    options,
    label,
    value,
    defaultValue,
    onChange,
    helperText,
    error,
    required = false,
    disabled = false,
    orientation = "vertical",
    className = "",
    "aria-describedby": describedBy,
    "aria-invalid": ariaInvalid,
    ...props
}: RadioGroupProps) {
    const generatedId = useId();
    const groupId = id ?? generatedId;
    const groupName = name ?? groupId;

    const helperId = `${groupId}-helper`;
    const errorId = `${groupId}-error`;

    const descriptionIds = [
        describedBy,
        helperText ? helperId : undefined,
        error ? errorId : undefined,
    ]
        .filter(Boolean)
        .join(" ") || undefined;

    return (
        <fieldset
            {...props}
            id={groupId}
            disabled={disabled}
            aria-invalid={error ? true : ariaInvalid}
            aria-describedby={descriptionIds}
            className={`min-w-0 ${className}`}
        >
            <legend className={`${fieldLabelStyles} mb-2`}>
                {label}

                {required && (
                    <span
                        aria-hidden="true"
                        className="ml-1 text-red-700"
                    >
                        *
                    </span>
                )}
            </legend>

            <div
                className={`
                    flex gap-3
                    ${orientation === "horizontal"
                        ? "flex-row flex-wrap"
                        : "flex-col"}
                `}
            >
                {options.map((option, index) => {
                    const optionId = `${groupId}-${index}`;
                    const optionDisabled = disabled || option.disabled;

                    return (
                        <div
                            key={option.value}
                            className="flex items-center gap-2"
                        >
                            <input
                                id={optionId}
                                type="radio"
                                name={groupName}
                                value={option.value}
                                checked={
                                    value !== undefined
                                        ? value === option.value
                                        : undefined
                                }
                                defaultChecked={
                                    value === undefined
                                        ? defaultValue === option.value
                                        : undefined
                                }
                                disabled={optionDisabled}
                                required={required}
                                onChange={() => onChange?.(option.value)}
                                className="
                                    h-4 w-4 shrink-0 cursor-pointer
                                    accent-primary
                                    focus-visible:outline-2
                                    focus-visible:outline-offset-2
                                    focus-visible:outline-primary
                                    disabled:cursor-not-allowed
                                    disabled:opacity-50
                                "
                            />

                            <label
                                htmlFor={optionId}
                                className={`
                                    ${fieldLabelStyles}
                                    ${optionDisabled
                                        ? "cursor-not-allowed opacity-50"
                                        : "cursor-pointer"}
                                `}
                            >
                                {option.label}
                            </label>
                        </div>
                    );
                })}
            </div>

            {helperText && (
                <p id={helperId} className={`mt-2 ${fieldHelperStyles}`}>
                    {helperText}
                </p>
            )}

            {error && (
                <p id={errorId} className={`mt-2 ${fieldErrorStyles}`}>
                    {error}
                </p>
            )}
        </fieldset>
    );
}


export type FieldSize = "sm" | "md" | "lg";

export const fieldBaseStyles = `
    block w-full rounded-lg border bg-white text-ink
    placeholder:text-ink/50
    transition-colors
    focus-visible:outline-2
    focus-visible:outline-offset-2
    disabled:cursor-not-allowed
    disabled:opacity-50
`;

export const fieldSizeStyles: Record<FieldSize, string> = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-4 py-3 text-lg",
};

export const fieldStateStyles = {
    default: "border-primary/30 focus-visible:outline-primary",
    error: "border-red-600 focus-visible:outline-red-600",
};

export const fieldLabelStyles =
    "block text-sm font-medium text-ink";

export const fieldHelperStyles =
    "text-sm text-ink/70";

export const fieldErrorStyles =
    "text-sm text-red-700";

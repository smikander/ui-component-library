
import { useEffect, useId, useRef } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";

type ModalSize = "sm" | "md" | "lg" | "xl";

interface ModalProps {
    open: boolean;
    onClose: () => void;
    title: string;
    description?: string;
    children: ReactNode;
    footer?: ReactNode;
    size?: ModalSize;
    closeOnEscape?: boolean;
    closeOnBackdrop?: boolean;
    showCloseButton?: boolean;
    className?: string;
}

const sizeStyles: Record<ModalSize, string> = {
    sm: "max-w-sm",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
};

export default function Modal({
    open,
    onClose,
    title,
    description,
    children,
    footer,
    size = "md",
    closeOnEscape = true,
    closeOnBackdrop = true,
    showCloseButton = true,
    className = "",
}: ModalProps) {
    const id = useId();
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog || !open) {
            return;
        }

        const previousFocus =
            document.activeElement instanceof HTMLElement
                ? document.activeElement
                : null;

        if (!dialog.open) {
            dialog.showModal();
        }

        return () => {
            if (dialog.open) {
                dialog.close();
            }

            if (previousFocus?.isConnected) {
                previousFocus.focus();
            }
        };
    }, [open]);

    if (typeof document === "undefined") {
        return null;
    }

    return createPortal(
        <dialog
            ref={dialogRef}
            aria-labelledby={`${id}-title`}
            aria-describedby={
                description ? `${id}-description` : undefined
            }
            aria-modal="true"
            onCancel={(event) => {
                event.preventDefault();

                if (closeOnEscape) {
                    onClose();
                }
            }}
            onClick={(event) => {
                if (
                    closeOnBackdrop &&
                    event.target === event.currentTarget
                ) {
                    onClose();
                }
            }}
            className={`
                fixed inset-0 m-auto
                max-h-[90dvh] w-[calc(100%-2rem)]
                overflow-y-auto rounded-xl
                bg-white p-0 text-ink shadow-xl
                backdrop:bg-black/50
                ${sizeStyles[size]}
                ${className}
            `}
        >
            <div className="flex flex-col">
                <header className="flex items-start gap-4 p-6">
                    <div className="min-w-0 flex-1">
                        <h2
                            id={`${id}-title`}
                            className="text-xl font-semibold text-primary"
                        >
                            {title}
                        </h2>

                        {description && (
                            <p
                                id={`${id}-description`}
                                className="mt-1 text-sm text-ink/70"
                            >
                                {description}
                            </p>
                        )}
                    </div>

                    {showCloseButton && (
                        <button
                            type="button"
                            aria-label="Close dialog"
                            onClick={onClose}
                            className="
                                shrink-0 rounded-md p-1
                                text-ink/70 hover:bg-primary/10
                                focus-visible:outline-2
                                focus-visible:outline-primary
                            "
                        >
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                className="h-5 w-5"
                            >
                                <path d="m6 6 12 12M18 6 6 18" />
                            </svg>
                        </button>
                    )}
                </header>

                <div className="px-6 pb-6">
                    {children}
                </div>

                {footer && (
                    <footer
                        className="
                            flex flex-wrap justify-end gap-3
                            border-t border-primary/10
                            px-6 py-4
                        "
                    >
                        {footer}
                    </footer>
                )}
            </div>
        </dialog>,
        document.body
    );
}

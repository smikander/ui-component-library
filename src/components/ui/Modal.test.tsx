
import {
    describe,
    it,
    expect,
    vi,
    beforeAll,
    afterAll,
} from "vitest";

import {
    render,
    screen,
    fireEvent,
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";
import Modal from "./Modal";

describe("Modal", () => {
    beforeAll(() => {
        Object.defineProperty(
            HTMLDialogElement.prototype,
            "showModal",
            {
                configurable: true,
                writable: true,
                value: vi.fn(function (
                    this: HTMLDialogElement
                ) {
                    this.setAttribute("open", "");
                }),
            }
        );

        Object.defineProperty(
            HTMLDialogElement.prototype,
            "close",
            {
                configurable: true,
                writable: true,
                value: vi.fn(function (
                    this: HTMLDialogElement
                ) {
                    this.removeAttribute("open");
                }),
            }
        );
    });

    afterAll(() => {
        Reflect.deleteProperty(
            HTMLDialogElement.prototype,
            "showModal"
        );

        Reflect.deleteProperty(
            HTMLDialogElement.prototype,
            "close"
        );

        vi.restoreAllMocks();
    });

    const defaultProps = {
        open: true,
        onClose: () => { },
        title: "Example dialog",
    };

    it("renders an open dialog", () => {
        render(
            <Modal {...defaultProps}>Content</Modal>
        );

        expect(screen.getByRole("dialog"))
            .toHaveAttribute("open");
    });

    it("is hidden when closed", () => {
        render(
            <Modal {...defaultProps} open={false}>
                Content
            </Modal>
        );

        expect(screen.queryByRole("dialog"))
            .not.toBeInTheDocument();
    });

    it("renders its content", () => {
        render(
            <Modal {...defaultProps}>Dialog content</Modal>
        );

        expect(screen.getByText("Dialog content"))
            .toBeVisible();
    });

    it("provides an accessible name", () => {
        render(
            <Modal {...defaultProps}>Content</Modal>
        );

        expect(
            screen.getByRole("dialog", {
                name: "Example dialog",
            })
        ).toBeInTheDocument();
    });

    it("provides an accessible description", () => {
        render(
            <Modal
                {...defaultProps}
                description="Additional information"
            >
                Content
            </Modal>
        );

        expect(screen.getByRole("dialog"))
            .toHaveAccessibleDescription(
                "Additional information"
            );
    });

    it("renders footer content", () => {
        render(
            <Modal
                {...defaultProps}
                footer={<button>Confirm</button>}
            >
                Content
            </Modal>
        );

        expect(
            screen.getByRole("button", { name: "Confirm" })
        ).toBeInTheDocument();
    });

    it("calls onClose from the close button", async () => {
        const user = userEvent.setup();
        const onClose = vi.fn();

        render(
            <Modal {...defaultProps} onClose={onClose}>
                Content
            </Modal>
        );

        await user.click(
            screen.getByRole("button", {
                name: "Close dialog",
            })
        );

        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("supports hiding the close button", () => {
        render(
            <Modal {...defaultProps} showCloseButton={false}>
                Content
            </Modal>
        );

        expect(
            screen.queryByRole("button", {
                name: "Close dialog",
            })
        ).not.toBeInTheDocument();
    });

    it("calls onClose on a cancel event", () => {
        const onClose = vi.fn();

        render(
            <Modal {...defaultProps} onClose={onClose}>
                Content
            </Modal>
        );

        fireEvent(
            screen.getByRole("dialog"),
            new Event("cancel", {
                cancelable: true,
            })
        );

        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("can disable Escape dismissal", () => {
        const onClose = vi.fn();

        render(
            <Modal
                {...defaultProps}
                onClose={onClose}
                closeOnEscape={false}
            >
                Content
            </Modal>
        );

        fireEvent(
            screen.getByRole("dialog"),
            new Event("cancel", {
                cancelable: true,
            })
        );

        expect(onClose).not.toHaveBeenCalled();
    });

    it("supports backdrop dismissal", () => {
        const onClose = vi.fn();

        render(
            <Modal {...defaultProps} onClose={onClose}>
                Content
            </Modal>
        );

        fireEvent.click(screen.getByRole("dialog"));

        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("can disable backdrop dismissal", () => {
        const onClose = vi.fn();

        render(
            <Modal
                {...defaultProps}
                onClose={onClose}
                closeOnBackdrop={false}
            >
                Content
            </Modal>
        );

        fireEvent.click(screen.getByRole("dialog"));

        expect(onClose).not.toHaveBeenCalled();
    });

    it("does not dismiss when content is clicked", () => {
        const onClose = vi.fn();

        render(
            <Modal {...defaultProps} onClose={onClose}>
                Content
            </Modal>
        );

        fireEvent.click(screen.getByText("Content"));

        expect(onClose).not.toHaveBeenCalled();
    });

    it("opens when the open prop changes", () => {
        const { rerender } = render(
            <Modal {...defaultProps} open={false}>
                Content
            </Modal>
        );

        rerender(
            <Modal {...defaultProps} open>
                Content
            </Modal>
        );

        expect(screen.getByRole("dialog"))
            .toHaveAttribute("open");
    });

    it("closes when the open prop changes", () => {
        const { rerender } = render(
            <Modal {...defaultProps}>Content</Modal>
        );

        rerender(
            <Modal {...defaultProps} open={false}>
                Content
            </Modal>
        );

        expect(screen.queryByRole("dialog"))
            .not.toBeInTheDocument();
    });

    it.each([
        { size: "sm", expectedClass: "max-w-sm" },
        { size: "md", expectedClass: "max-w-lg" },
        { size: "lg", expectedClass: "max-w-2xl" },
        { size: "xl", expectedClass: "max-w-4xl" },
    ] as const)(
        "supports $size size",
        ({ size, expectedClass }) => {
            render(
                <Modal {...defaultProps} size={size}>
                    Content
                </Modal>
            );

            expect(screen.getByRole("dialog"))
                .toHaveClass(expectedClass);
        }
    );

    it("supports custom classes", () => {
        render(
            <Modal
                {...defaultProps}
                className="custom-modal"
            >
                Content
            </Modal>
        );

        expect(screen.getByRole("dialog"))
            .toHaveClass("custom-modal");
    });

    it("renders through a portal", () => {
        const { container } = render(
            <Modal {...defaultProps}>Content</Modal>
        );

        const dialog = screen.getByRole("dialog");

        expect(dialog.parentElement).toBe(document.body);
        expect(container).not.toContainElement(dialog);
    });

    it("restores focus when closed", () => {
        const { rerender } = render(
            <>
                <button>Open dialog</button>

                <Modal {...defaultProps} open={false}>
                    Content
                </Modal>
            </>
        );

        const trigger = screen.getByRole("button", {
            name: "Open dialog",
        });

        trigger.focus();

        rerender(
            <>
                <button>Open dialog</button>

                <Modal {...defaultProps}>Content</Modal>
            </>
        );

        screen.getByRole("button", {
            name: "Close dialog",
        }).focus();

        rerender(
            <>
                <button>Open dialog</button>

                <Modal {...defaultProps} open={false}>
                    Content
                </Modal>
            </>
        );

        expect(trigger).toHaveFocus();
    });
});

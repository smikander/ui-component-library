
import {
    describe,
    it,
    expect,
    vi,
    beforeEach,
    afterEach,
} from "vitest";

import {
    render,
    screen,
    act,
    fireEvent,
    cleanup,
} from "@testing-library/react";

import Toast from "./Toast";

describe("Toast", () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        cleanup();
        vi.clearAllTimers();
        vi.useRealTimers();
    });

    function advanceTime(ms: number) {
        act(() => {
            vi.advanceTimersByTime(ms);
        });
    }

    it("renders notification content", () => {
        render(<Toast>Notification message</Toast>);

        expect(
            screen.getByText("Notification message")
        ).toBeInTheDocument();
    });

    it("renders a title", () => {
        render(
            <Toast title="Saved">
                Changes saved successfully.
            </Toast>
        );

        expect(screen.getByText("Saved"))
            .toBeInTheDocument();
    });

    it("uses info variant by default", () => {
        render(<Toast>Message</Toast>);

        expect(screen.getByRole("status"))
            .toHaveClass("border-l-blue-600");
    });

    it.each([
        { variant: "info", expectedClass: "border-l-blue-600" },
        { variant: "success", expectedClass: "border-l-green-600" },
        { variant: "warning", expectedClass: "border-l-amber-600" },
        { variant: "error", expectedClass: "border-l-red-600" },
    ] as const)(
        "supports $variant variant",
        ({ variant, expectedClass }) => {
            render(
                <Toast variant={variant}>Message</Toast>
            );

            const role = variant === "error"
                ? "alert"
                : "status";

            expect(screen.getByRole(role))
                .toHaveClass(expectedClass);
        }
    );

    it("uses alert role for errors", () => {
        render(<Toast variant="error">Error</Toast>);

        expect(screen.getByRole("alert"))
            .toBeInTheDocument();
    });

    it("dismisses automatically after five seconds", () => {
        render(<Toast>Message</Toast>);

        advanceTime(4999);

        expect(screen.getByRole("status"))
            .toBeInTheDocument();

        advanceTime(1);

        expect(screen.queryByRole("status"))
            .not.toBeInTheDocument();
    });

    it("supports a custom duration", () => {
        render(<Toast duration={2000}>Message</Toast>);

        advanceTime(2000);

        expect(screen.queryByRole("status"))
            .not.toBeInTheDocument();
    });

    it.each([0, -100, NaN, Infinity])(
        "does not auto-dismiss with duration %s",
        (duration) => {
            render(
                <Toast duration={duration}>Message</Toast>
            );

            advanceTime(60000);

            expect(screen.getByRole("status"))
                .toBeInTheDocument();
        }
    );

    it("calls onDismiss after automatic dismissal", () => {
        const onDismiss = vi.fn();

        render(
            <Toast duration={1000} onDismiss={onDismiss}>
                Message
            </Toast>
        );

        advanceTime(1000);

        expect(onDismiss).toHaveBeenCalledTimes(1);
    });

    it("supports manual dismissal", () => {
        render(<Toast>Message</Toast>);

        fireEvent.click(
            screen.getByRole("button", {
                name: "Dismiss notification",
            })
        );

        expect(screen.queryByRole("status"))
            .not.toBeInTheDocument();
    });

    it("calls onDismiss after manual dismissal", () => {
        const onDismiss = vi.fn();

        render(
            <Toast onDismiss={onDismiss}>Message</Toast>
        );

        fireEvent.click(screen.getByRole("button"));

        expect(onDismiss).toHaveBeenCalledTimes(1);
    });

    it("does not dismiss twice", () => {
        const onDismiss = vi.fn();

        render(
            <Toast onDismiss={onDismiss}>Message</Toast>
        );

        fireEvent.click(screen.getByRole("button"));

        advanceTime(10000);

        expect(onDismiss).toHaveBeenCalledTimes(1);
    });

    it("pauses dismissal while hovered", () => {
        render(<Toast duration={1000}>Message</Toast>);

        fireEvent.mouseEnter(screen.getByRole("status"));

        advanceTime(5000);

        expect(screen.getByRole("status"))
            .toBeInTheDocument();
    });

    it("restarts the timer when hover ends", () => {
        render(<Toast duration={1000}>Message</Toast>);

        const toast = screen.getByRole("status");

        fireEvent.mouseEnter(toast);

        advanceTime(5000);

        fireEvent.mouseLeave(toast);

        advanceTime(999);

        expect(toast).toBeInTheDocument();

        advanceTime(1);

        expect(screen.queryByRole("status"))
            .not.toBeInTheDocument();
    });

    it("pauses dismissal while focused", () => {
        render(<Toast duration={1000}>Message</Toast>);

        fireEvent.focus(screen.getByRole("button"));

        advanceTime(5000);

        expect(screen.getByRole("status"))
            .toBeInTheDocument();
    });

    it("restarts the timer after focus leaves", () => {
        render(<Toast duration={1000}>Message</Toast>);

        const button = screen.getByRole("button");

        fireEvent.focus(button);

        advanceTime(5000);

        fireEvent.blur(button);

        advanceTime(1000);

        expect(screen.queryByRole("status"))
            .not.toBeInTheDocument();
    });

    it("cleans up the timer on unmount", () => {
        const onDismiss = vi.fn();

        const { unmount } = render(
            <Toast onDismiss={onDismiss}>Message</Toast>
        );

        unmount();

        advanceTime(10000);

        expect(onDismiss).not.toHaveBeenCalled();
    });

    it("supports custom HTML attributes", () => {
        render(
            <Toast
                id="custom-toast"
                className="custom-class"
            >
                Message
            </Toast>
        );

        const toast = screen.getByRole("status");

        expect(toast).toHaveAttribute("id", "custom-toast");
        expect(toast).toHaveClass("custom-class");
    });

    it("uses a non-submit dismiss button", () => {
        render(<Toast>Message</Toast>);

        expect(screen.getByRole("button"))
            .toHaveAttribute("type", "button");
    });

    it("supports nested content", () => {
        render(
            <Toast>
                Changes <strong>saved</strong>.
            </Toast>
        );

        expect(screen.getByText("saved").tagName)
            .toBe("STRONG");
    });
});

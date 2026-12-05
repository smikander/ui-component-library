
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

import Tooltip from "./Tooltip";

describe("Tooltip", () => {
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

    function getTrigger() {
        return screen.getByRole("button", {
            name: "Edit",
        });
    }

    function getTooltip() {
        return screen.getByRole("tooltip");
    }

    it("renders the trigger element", () => {
        render(
            <Tooltip content="Edit profile">
                <button>Edit</button>
            </Tooltip>
        );

        expect(getTrigger()).toBeInTheDocument();
    });

    it("is visually hidden by default", () => {
        render(
            <Tooltip content="Edit profile">
                <button>Edit</button>
            </Tooltip>
        );

        expect(getTooltip()).toHaveClass("sr-only");
    });

    it("provides an accessible description", () => {
        render(
            <Tooltip content="Edit profile">
                <button>Edit</button>
            </Tooltip>
        );

        expect(getTrigger())
            .toHaveAccessibleDescription("Edit profile");
    });

    it("associates the tooltip with the trigger", () => {
        render(
            <Tooltip content="Edit profile">
                <button>Edit</button>
            </Tooltip>
        );

        expect(getTrigger()).toHaveAttribute(
            "aria-describedby",
            getTooltip().id
        );
    });

    it("shows the tooltip after the default delay", () => {
        render(
            <Tooltip content="Edit profile">
                <button>Edit</button>
            </Tooltip>
        );

        fireEvent.mouseEnter(getTrigger());

        advanceTime(299);

        expect(getTooltip()).toHaveClass("sr-only");

        advanceTime(1);

        expect(getTooltip()).not.toHaveClass("sr-only");
    });

    it("supports a custom delay", () => {
        render(
            <Tooltip content="Edit profile" delay={1000}>
                <button>Edit</button>
            </Tooltip>
        );

        fireEvent.mouseEnter(getTrigger());

        advanceTime(999);

        expect(getTooltip()).toHaveClass("sr-only");

        advanceTime(1);

        expect(getTooltip()).not.toHaveClass("sr-only");
    });

    it("supports immediate display", () => {
        render(
            <Tooltip content="Edit profile" delay={0}>
                <button>Edit</button>
            </Tooltip>
        );

        fireEvent.mouseEnter(getTrigger());

        expect(getTooltip()).not.toHaveClass("sr-only");
    });

    it("hides the tooltip when the mouse leaves", () => {
        render(
            <Tooltip content="Edit profile" delay={0}>
                <button>Edit</button>
            </Tooltip>
        );

        fireEvent.mouseEnter(getTrigger());
        fireEvent.mouseLeave(getTrigger());

        expect(getTooltip()).toHaveClass("sr-only");
    });

    it("cancels the timer when the mouse leaves early", () => {
        render(
            <Tooltip content="Edit profile">
                <button>Edit</button>
            </Tooltip>
        );

        fireEvent.mouseEnter(getTrigger());

        advanceTime(100);

        fireEvent.mouseLeave(getTrigger());

        advanceTime(500);

        expect(getTooltip()).toHaveClass("sr-only");
    });

    it("shows the tooltip on focus", () => {
        render(
            <Tooltip content="Edit profile" delay={0}>
                <button>Edit</button>
            </Tooltip>
        );

        fireEvent.focus(getTrigger());

        expect(getTooltip()).not.toHaveClass("sr-only");
    });

    it("hides the tooltip when focus leaves", () => {
        render(
            <Tooltip content="Edit profile" delay={0}>
                <button>Edit</button>
            </Tooltip>
        );

        fireEvent.focus(getTrigger());
        fireEvent.blur(getTrigger());

        expect(getTooltip()).toHaveClass("sr-only");
    });

    it("remains visible while the trigger is focused", () => {
        render(
            <Tooltip content="Edit profile" delay={0}>
                <button>Edit</button>
            </Tooltip>
        );

        fireEvent.focus(getTrigger());
        fireEvent.mouseEnter(getTrigger());
        fireEvent.mouseLeave(getTrigger());

        expect(getTooltip()).not.toHaveClass("sr-only");
    });

    it("remains visible while hovered after focus leaves", () => {
        render(
            <Tooltip content="Edit profile" delay={0}>
                <button>Edit</button>
            </Tooltip>
        );

        fireEvent.mouseEnter(getTrigger());
        fireEvent.focus(getTrigger());
        fireEvent.blur(getTrigger());

        expect(getTooltip()).not.toHaveClass("sr-only");
    });

    it("can be dismissed with Escape", () => {
        render(
            <Tooltip content="Edit profile" delay={0}>
                <button>Edit</button>
            </Tooltip>
        );

        fireEvent.focus(getTrigger());

        fireEvent.keyDown(document, { key: "Escape" });

        expect(getTooltip()).toHaveClass("sr-only");
    });

    it("can be reopened after Escape dismissal", () => {
        render(
            <Tooltip content="Edit profile" delay={0}>
                <button>Edit</button>
            </Tooltip>
        );

        fireEvent.mouseEnter(getTrigger());

        fireEvent.keyDown(document, { key: "Escape" });

        fireEvent.mouseLeave(getTrigger());
        fireEvent.mouseEnter(getTrigger());

        expect(getTooltip()).not.toHaveClass("sr-only");
    });

    it("does not render a disabled tooltip", () => {
        render(
            <Tooltip content="Edit profile" disabled>
                <button>Edit</button>
            </Tooltip>
        );

        fireEvent.mouseEnter(getTrigger());

        advanceTime(1000);

        expect(
            screen.queryByRole("tooltip")
        ).not.toBeInTheDocument();

        expect(getTrigger())
            .not.toHaveAttribute("aria-describedby");
    });

    it.each([
        { placement: "top", expectedClass: "bottom-full" },
        { placement: "bottom", expectedClass: "top-full" },
        { placement: "left", expectedClass: "right-full" },
        { placement: "right", expectedClass: "left-full" },
    ] as const)(
        "supports $placement placement",
        ({ placement, expectedClass }) => {
            render(
                <Tooltip
                    content="Edit profile"
                    placement={placement}
                >
                    <button>Edit</button>
                </Tooltip>
            );

            expect(getTooltip()).toHaveClass(expectedClass);
        }
    );

    it("uses top placement by default", () => {
        render(
            <Tooltip content="Edit profile">
                <button>Edit</button>
            </Tooltip>
        );

        expect(getTooltip()).toHaveClass("bottom-full");
    });

    it("preserves existing accessible descriptions", () => {
        render(
            <>
                <span id="existing-description">
                    Existing description
                </span>

                <Tooltip content="Edit profile">
                    <button
                        aria-describedby="existing-description"
                    >
                        Edit
                    </button>
                </Tooltip>
            </>
        );

        expect(getTrigger()).toHaveAccessibleDescription(
            "Existing description Edit profile"
        );
    });

    it("supports custom classes", () => {
        render(
            <Tooltip
                content="Edit profile"
                className="custom-tooltip"
            >
                <button>Edit</button>
            </Tooltip>
        );

        expect(screen.getByText("Edit profile"))
            .toHaveClass("custom-tooltip");
    });

    it("supports nested tooltip content", () => {
        render(
            <Tooltip content={<strong>Edit profile</strong>}>
                <button>Edit</button>
            </Tooltip>
        );

        expect(screen.getByText("Edit profile").tagName)
            .toBe("STRONG");
    });

    it("cleans up pending timers on unmount", () => {
        const { unmount } = render(
            <Tooltip content="Edit profile">
                <button>Edit</button>
            </Tooltip>
        );

        fireEvent.mouseEnter(getTrigger());

        unmount();

        expect(vi.getTimerCount()).toBe(0);
    });

    it("generates unique tooltip IDs", () => {
        render(
            <>
                <Tooltip content="First">
                    <button>First</button>
                </Tooltip>

                <Tooltip content="Second">
                    <button>Second</button>
                </Tooltip>
            </>
        );

        const tooltips = screen.getAllByRole("tooltip");

        expect(tooltips[0].id).not.toBe(tooltips[1].id);
    });
});


import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Switch from "./Switch";

describe("Switch", () => {
    it("renders a switch", () => {
        render(<Switch />);

        expect(screen.getByRole("switch")).toBeInTheDocument();
    });

    it("has an accessible label", () => {
        render(<Switch label="Notifications" />);

        expect(
            screen.getByRole("switch", { name: "Notifications" })
        ).toBeInTheDocument();
    });

    it("is unchecked by default", () => {
        render(<Switch />);

        expect(screen.getByRole("switch")).not.toBeChecked();
    });

    it("supports defaultChecked", () => {
        render(<Switch defaultChecked />);

        expect(screen.getByRole("switch")).toBeChecked();
    });

    it("toggles when clicked", async () => {
        const user = userEvent.setup();
        render(<Switch />);

        const toggle = screen.getByRole("switch");

        await user.click(toggle);
        expect(toggle).toBeChecked();

        await user.click(toggle);
        expect(toggle).not.toBeChecked();
    });

    it("toggles when the label is clicked", async () => {
        const user = userEvent.setup();

        render(<Switch label="Notifications" />);

        await user.click(screen.getByText("Notifications"));

        expect(screen.getByRole("switch")).toBeChecked();
    });

    it("calls onChange when toggled", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<Switch onChange={onChange} />);

        await user.click(screen.getByRole("switch"));

        expect(onChange).toHaveBeenCalledTimes(1);
    });

    it("supports a controlled state", () => {
        const { rerender } = render(
            <Switch checked={false} onChange={vi.fn()} />
        );

        expect(screen.getByRole("switch")).not.toBeChecked();

        rerender(
            <Switch checked onChange={vi.fn()} />
        );

        expect(screen.getByRole("switch")).toBeChecked();
    });

    it("supports disabled state", () => {
        render(<Switch disabled />);

        expect(screen.getByRole("switch")).toBeDisabled();
    });

    it("does not toggle when disabled", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<Switch disabled onChange={onChange} />);

        await user.click(screen.getByRole("switch"));

        expect(screen.getByRole("switch")).not.toBeChecked();
        expect(onChange).not.toHaveBeenCalled();
    });

    it("displays accessible helper text", () => {
        render(
            <Switch helperText="Receive desktop notifications" />
        );

        expect(screen.getByRole("switch"))
            .toHaveAccessibleDescription(
                "Receive desktop notifications"
            );
    });

    it("supports custom HTML attributes", () => {
        render(
            <Switch
                id="notifications"
                name="notifications"
                value="enabled"
            />
        );

        const toggle = screen.getByRole("switch");

        expect(toggle).toHaveAttribute("id", "notifications");
        expect(toggle).toHaveAttribute("name", "notifications");
        expect(toggle).toHaveAttribute("value", "enabled");
    });

    it("accepts a custom className", () => {
        render(
            <Switch
                className="custom-switch"
                data-testid="switch"
            />
        );

        expect(
            screen.getByTestId("switch").closest(".custom-switch")
        ).toBeInTheDocument();
    });

    it.each([
        { size: "sm", expectedClasses: ["h-5", "w-9"] },
        { size: "md", expectedClasses: ["h-6", "w-11"] },
        { size: "lg", expectedClasses: ["h-8", "w-14"] },
    ] as const)(
        "supports $size size",
        ({ size, expectedClasses }) => {
            render(<Switch size={size} />);

            expect(
                screen.getByRole("switch").nextElementSibling
            ).toHaveClass(...expectedClasses);
        }
    );

    it("uses medium size by default", () => {
        render(<Switch />);

        expect(
            screen.getByRole("switch").nextElementSibling
        ).toHaveClass("h-6", "w-11");
    });

    it("can be toggled with the keyboard", async () => {
        const user = userEvent.setup();
        render(<Switch />);

        await user.tab();

        expect(screen.getByRole("switch")).toHaveFocus();

        await user.keyboard(" ");

        expect(screen.getByRole("switch")).toBeChecked();
    });

    it("skips disabled switch during keyboard navigation", async () => {
        const user = userEvent.setup();

        render(
            <>
                <Switch label="Disabled" disabled />
                <Switch label="Enabled" />
            </>
        );

        await user.tab();

        expect(screen.getByLabelText("Enabled")).toHaveFocus();
    });

    it("hides decorative elements from assistive technology", () => {
        render(<Switch />);

        const track = screen.getByRole("switch").nextElementSibling;
        const thumb = track?.nextElementSibling;

        expect(track).toHaveAttribute("aria-hidden", "true");
        expect(thumb).toHaveAttribute("aria-hidden", "true");
    });

    it("supports reduced motion through CSS", () => {
        render(<Switch />);

        const track = screen.getByRole("switch").nextElementSibling;
        const thumb = track?.nextElementSibling;

        expect(track).toHaveClass("motion-reduce:transition-none");
        expect(thumb).toHaveClass("motion-reduce:transition-none");
    });
});


import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Checkbox from "./Checkbox";

describe("Checkbox", () => {
    it("renders a checkbox", () => {
        render(<Checkbox />);

        expect(screen.getByRole("checkbox")).toBeInTheDocument();
    });

    it("associates the label with the checkbox", () => {
        render(<Checkbox label="Accept terms" />);

        expect(
            screen.getByRole("checkbox", { name: "Accept terms" })
        ).toBeInTheDocument();
    });

    it("is unchecked by default", () => {
        render(<Checkbox />);

        expect(screen.getByRole("checkbox")).not.toBeChecked();
    });

    it("supports defaultChecked", () => {
        render(<Checkbox defaultChecked />);

        expect(screen.getByRole("checkbox")).toBeChecked();
    });

    it("toggles when clicked", async () => {
        const user = userEvent.setup();
        render(<Checkbox />);

        const checkbox = screen.getByRole("checkbox");

        await user.click(checkbox);
        expect(checkbox).toBeChecked();

        await user.click(checkbox);
        expect(checkbox).not.toBeChecked();
    });

    it("toggles when the label is clicked", async () => {
        const user = userEvent.setup();
        render(<Checkbox label="Accept terms" />);

        await user.click(screen.getByText("Accept terms"));

        expect(screen.getByRole("checkbox")).toBeChecked();
    });

    it("calls onChange", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<Checkbox onChange={onChange} />);

        await user.click(screen.getByRole("checkbox"));

        expect(onChange).toHaveBeenCalledTimes(1);
    });

    it("supports controlled checked state", () => {
        const { rerender } = render(
            <Checkbox checked={false} onChange={vi.fn()} />
        );

        expect(screen.getByRole("checkbox")).not.toBeChecked();

        rerender(
            <Checkbox checked onChange={vi.fn()} />
        );

        expect(screen.getByRole("checkbox")).toBeChecked();
    });

    it("supports disabled state", () => {
        render(<Checkbox disabled />);

        expect(screen.getByRole("checkbox")).toBeDisabled();
    });

    it("does not toggle when disabled", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<Checkbox disabled onChange={onChange} />);

        await user.click(screen.getByRole("checkbox"));

        expect(screen.getByRole("checkbox")).not.toBeChecked();
        expect(onChange).not.toHaveBeenCalled();
    });

    it("supports required state", () => {
        render(<Checkbox label="Accept terms" required />);

        expect(screen.getByRole("checkbox")).toBeRequired();
        expect(screen.getByText("*")).toBeInTheDocument();
    });

    it("supports indeterminate state", () => {
        render(<Checkbox indeterminate />);

        expect(screen.getByRole("checkbox")).toBePartiallyChecked();
    });

    it("updates indeterminate state", () => {
        const { rerender } = render(
            <Checkbox indeterminate />
        );

        expect(screen.getByRole("checkbox")).toBePartiallyChecked();

        rerender(<Checkbox indeterminate={false} />);

        expect(
            screen.getByRole("checkbox")
        ).not.toBePartiallyChecked();
    });

    it("displays accessible helper text", () => {
        render(<Checkbox helperText="Optional selection" />);

        expect(screen.getByRole("checkbox"))
            .toHaveAccessibleDescription("Optional selection");
    });

    it("displays an accessible error", () => {
        render(<Checkbox error="Selection is required" />);

        const checkbox = screen.getByRole("checkbox");

        expect(checkbox).toHaveAttribute("aria-invalid", "true");
        expect(checkbox).toHaveAccessibleDescription(
            "Selection is required"
        );
    });

    it("associates helper text and error", () => {
        render(
            <Checkbox
                helperText="Read the terms"
                error="Acceptance is required"
            />
        );

        expect(screen.getByRole("checkbox"))
            .toHaveAccessibleDescription(
                "Read the terms Acceptance is required"
            );
    });

    it("supports custom HTML attributes", () => {
        render(
            <Checkbox
                id="terms"
                name="terms"
                value="accepted"
                className="custom-checkbox"
            />
        );

        const checkbox = screen.getByRole("checkbox");

        expect(checkbox).toHaveAttribute("id", "terms");
        expect(checkbox).toHaveAttribute("name", "terms");
        expect(checkbox).toHaveAttribute("value", "accepted");
        expect(checkbox).toHaveClass("custom-checkbox");
    });

    it("can be toggled with the keyboard", async () => {
        const user = userEvent.setup();
        render(<Checkbox />);

        await user.tab();

        expect(screen.getByRole("checkbox")).toHaveFocus();

        await user.keyboard(" ");

        expect(screen.getByRole("checkbox")).toBeChecked();
    });

    it("skips disabled checkbox during keyboard navigation", async () => {
        const user = userEvent.setup();

        render(
            <>
                <Checkbox label="Disabled" disabled />
                <Checkbox label="Enabled" />
            </>
        );

        await user.tab();

        expect(screen.getByLabelText("Enabled")).toHaveFocus();
    });
});

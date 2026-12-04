import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Button from "./Button";

describe("Button", () => {
    it("renders button with correct text", () => {
        render(<Button>Save changes</Button>);

        const button = screen.getByRole("button", {
            name: "Save changes",
        });

        expect(button).toBeInTheDocument();
    });
    it("uses primary variant by default", () => {
        render(<Button>Save</Button>);

        const button = screen.getByRole("button");

        expect(button).toHaveClass("bg-primary");
        expect(button).toHaveClass("text-white");
    });
    it("uses medium size by default", () => {
        render(<Button>Reset</Button>);

        const button = screen.getByRole("button");

        expect(button).toHaveClass("px-4");
        expect(button).toHaveClass("py-2");
        expect(button).toHaveClass("text-base");
    });
    it("uses button type by default", () => {
        render(<Button>Start here</Button>);

        const button = screen.getByRole("button");

        expect(button).toHaveAttribute("type", "button");
    });
    it("is enabled by default", () => {
        render(<Button>Start here</Button>);

        const button = screen.getByRole("button");

        expect(button).toBeEnabled();
    });
    it.each([
        { variant: "primary", expectedClass: "bg-primary" },
        { variant: "secondary", expectedClass: "bg-secondary" },
        { variant: "outline", expectedClass: "border-primary" },
        { variant: "ghost", expectedClass: "text-primary" },
        { variant: "danger", expectedClass: "bg-red-700" },
    ] as const)("renders $variant variant", ({ variant, expectedClass }) => {
        render(<Button variant={variant}>Test button</Button>);

        const button = screen.getByRole("button");

        expect(button).toHaveClass(expectedClass);
    });
    const smClasses = ["px-3", "py-1.5", "text-sm"];
    const mdClasses = ["px-4", "py-2", "text-base"];
    const lgClasses = ["px-6", "py-3", "text-lg"];

    it.each([
        { size: "sm", expectedClass: smClasses },
        { size: "md", expectedClass: mdClasses },
        { size: "lg", expectedClass: lgClasses },
    ] as const)("renders $size size", ({ size, expectedClass }) => {
        render(<Button size={size}>Test button</Button>);

        const button = screen.getByRole("button");

        expect(button).toHaveClass(...expectedClass);
    });
    it("calls onClick when clicked", async () => {
        const user = userEvent.setup();
        const handleClick = vi.fn();

        render(<Button onClick={handleClick}>Click me</Button>);

        const button = screen.getByRole("button");

        await user.click(button);

        expect(handleClick).toHaveBeenCalledTimes(1);
    });
    it("is disabled when disabled prop is true", () => {
        render(<Button disabled>Click me</Button>);

        const button = screen.getByRole("button");

        expect(button).toBeDisabled();
    });
    it("does not call onClick when disabled", async () => {
        const user = userEvent.setup();
        const handleClick = vi.fn();

        render(<Button disabled onClick={handleClick}>Click me</Button>);

        const button = screen.getByRole("button");

        await user.click(button);

        expect(handleClick).not.toHaveBeenCalled();
    });
    it("calls onClick twice when clicked twice", async () => {
        const user = userEvent.setup();
        const handleClick = vi.fn();

        render(<Button onClick={handleClick}>Click me</Button>);

        const button = screen.getByRole("button");

        await user.click(button);
        await user.click(button);

        expect(handleClick).toHaveBeenCalledTimes(2);
    });
    it("accepts custom className", () => {
        render(<Button className="w-full">Save</Button>);

        const button = screen.getByRole("button");

        expect(button).toHaveClass("w-full");
        expect(button).toHaveClass("bg-primary");
    });
    it("accepts submit type", () => {
        render(<Button type="submit">Submit</Button>);

        const button = screen.getByRole("button");

        expect(button).toHaveAttribute("type", "submit");
    });
    it("accepts custom id", () => {
        render(<Button id="save-button">Save</Button>);

        const button = screen.getByRole("button");

        expect(button).toHaveAttribute("id", "save-button");
    });
    it("accepts title attribute", () => {
        render(<Button title="Save changes">Save Changes</Button>);

        const button = screen.getByRole("button");

        expect(button).toHaveAttribute("title", "Save changes");
    });
    it("accepts accessible label", () => {
        render(<Button aria-label="Save document">Submit</Button>);

        const button = screen.getByRole("button");

        expect(button).toHaveAccessibleName("Save document");
    });
    it("receives focus when tabbing", async () => {
        const user = userEvent.setup();

        render(<Button>Save</Button>);

        const button = screen.getByRole("button");

        await user.tab();

        expect(button).toHaveFocus();
    });
    it("calls onClick when Enter is pressed", async () => {
        const user = userEvent.setup();
        const handleClick = vi.fn();

        render(<Button onClick={handleClick}>Save</Button>);

        const button = screen.getByRole("button");

        await user.tab();
        await user.keyboard("{Enter}");

        expect(button).toHaveFocus();
        expect(handleClick).toHaveBeenCalledTimes(1);
    });
    it("skips disabled button when tabbing", async () => {
        const user = userEvent.setup();

        render(<Button disabled>Save</Button>);

        const button = screen.getByRole("button");

        await user.tab();

        expect(button).not.toHaveFocus();
    });
});

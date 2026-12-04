
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Input from "./Input";

describe("Input", () => {
    it("renders a textbox", () => {
        render(<Input />);
        expect(screen.getByRole("textbox")).toBeInTheDocument();
    });

    it("uses text type by default", () => {
        render(<Input />);
        expect(screen.getByRole("textbox")).toHaveAttribute(
            "type", "text"
        );
    });

    it("associates the label with the input", () => {
        render(<Input label="Email" />);
        expect(screen.getByLabelText("Email")).toBeInTheDocument();
    });

    it("supports a custom id", () => {
        render(<Input label="Email" id="email" />);
        expect(screen.getByLabelText("Email")).toHaveAttribute(
            "id", "email"
        );
    });

    it("generates unique ids", () => {
        render(
            <>
                <Input label="First name" />
                <Input label="Last name" />
            </>
        );

        expect(screen.getByLabelText("First name").id).not.toBe(
            screen.getByLabelText("Last name").id
        );
    });

    it("supports a placeholder", () => {
        render(<Input placeholder="Enter your name" />);
        expect(
            screen.getByPlaceholderText("Enter your name")
        ).toBeInTheDocument();
    });

    it.each(["email", "password", "number", "search", "tel"])(
        "supports input type %s",
        (type) => {
            render(<Input label="Field" type={type} />);
            expect(screen.getByLabelText("Field")).toHaveAttribute(
                "type", type
            );
        }
    );

    it("supports a default value", () => {
        render(<Input defaultValue="Example" />);
        expect(screen.getByRole("textbox")).toHaveValue("Example");
    });

    it("allows typing", async () => {
        const user = userEvent.setup();
        render(<Input />);

        const input = screen.getByRole("textbox");
        await user.type(input, "Hello");

        expect(input).toHaveValue("Hello");
    });

    it("calls onChange when typing", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<Input onChange={onChange} />);
        await user.type(screen.getByRole("textbox"), "abc");

        expect(onChange).toHaveBeenCalledTimes(3);
    });

    it("supports a controlled value", () => {
        const { rerender } = render(
            <Input value="First" onChange={vi.fn()} />
        );

        expect(screen.getByRole("textbox")).toHaveValue("First");

        rerender(<Input value="Second" onChange={vi.fn()} />);

        expect(screen.getByRole("textbox")).toHaveValue("Second");
    });

    it("supports required fields", () => {
        render(<Input label="Name" required />);
        expect(screen.getByRole("textbox")).toBeRequired();
        expect(screen.getByText("*")).toBeInTheDocument();
    });

    it("supports disabled fields", () => {
        render(<Input disabled />);
        expect(screen.getByRole("textbox")).toBeDisabled();
    });

    it("prevents typing when disabled", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<Input disabled onChange={onChange} />);
        await user.type(screen.getByRole("textbox"), "Hello");

        expect(screen.getByRole("textbox")).toHaveValue("");
        expect(onChange).not.toHaveBeenCalled();
    });

    it("supports read-only fields", async () => {
        const user = userEvent.setup();

        render(<Input readOnly defaultValue="Original" />);

        const input = screen.getByRole("textbox");
        await user.type(input, "Changed");

        expect(input).toHaveValue("Original");
        expect(input).toHaveAttribute("readonly");
    });

    it("displays accessible helper text", () => {
        render(<Input helperText="Enter your full name" />);

        expect(screen.getByRole("textbox")).toHaveAccessibleDescription(
            "Enter your full name"
        );
    });

    it("displays an accessible error", () => {
        render(<Input error="Invalid email" />);

        const input = screen.getByRole("textbox");

        expect(input).toHaveAttribute("aria-invalid", "true");
        expect(input).toHaveAccessibleDescription("Invalid email");
        expect(input).toHaveClass("border-red-600");
    });

    it("associates both helper text and error", () => {
        render(
            <Input
                helperText="Use your work email"
                error="Invalid email"
            />
        );

        expect(screen.getByRole("textbox")).toHaveAccessibleDescription(
            "Use your work email Invalid email"
        );
    });

    it("preserves external descriptions", () => {
        render(
            <>
                <p id="external">External description</p>
                <Input
                    aria-describedby="external"
                    helperText="Helper text"
                />
            </>
        );

        expect(screen.getByRole("textbox")).toHaveAccessibleDescription(
            "External description Helper text"
        );
    });

    it.each([
        { size: "sm", expectedClass: "text-sm" },
        { size: "md", expectedClass: "text-base" },
        { size: "lg", expectedClass: "text-lg" },
    ] as const)("renders $size size", ({ size, expectedClass }) => {
        render(<Input size={size} />);

        expect(screen.getByRole("textbox")).toHaveClass(expectedClass);
    });

    it("accepts custom classes and HTML attributes", () => {
        render(
            <Input
                className="custom-input"
                name="username"
                autoComplete="username"
                maxLength={20}
            />
        );

        const input = screen.getByRole("textbox");

        expect(input).toHaveClass("custom-input");
        expect(input).toHaveAttribute("name", "username");
        expect(input).toHaveAttribute("autocomplete", "username");
        expect(input).toHaveAttribute("maxlength", "20");
    });

    it("can receive keyboard focus", async () => {
        const user = userEvent.setup();
        render(<Input />);

        await user.tab();

        expect(screen.getByRole("textbox")).toHaveFocus();
    });

    it("skips disabled input during keyboard navigation", async () => {
        const user = userEvent.setup();

        render(
            <>
                <Input label="Disabled" disabled />
                <Input label="Enabled" />
            </>
        );

        await user.tab();

        expect(screen.getByLabelText("Enabled")).toHaveFocus();
    });
});


import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Textarea from "./Textarea";

describe("Textarea", () => {
    it("renders a textarea element", () => {
        render(<Textarea />);

        expect(screen.getByRole("textbox").tagName).toBe("TEXTAREA");
    });

    it("associates the label with the textarea", () => {
        render(<Textarea label="Description" />);

        expect(
            screen.getByLabelText("Description")
        ).toBeInTheDocument();
    });

    it("supports a custom id", () => {
        render(<Textarea label="Message" id="message" />);

        expect(screen.getByLabelText("Message")).toHaveAttribute(
            "id", "message"
        );
    });

    it("uses four rows by default", () => {
        render(<Textarea />);

        expect(screen.getByRole("textbox")).toHaveAttribute(
            "rows", "4"
        );
    });

    it("supports a custom number of rows", () => {
        render(<Textarea rows={8} />);

        expect(screen.getByRole("textbox")).toHaveAttribute(
            "rows", "8"
        );
    });

    it("supports a placeholder", () => {
        render(<Textarea placeholder="Write here" />);

        expect(
            screen.getByPlaceholderText("Write here")
        ).toBeInTheDocument();
    });

    it("supports a default value", () => {
        render(<Textarea defaultValue="Initial text" />);

        expect(screen.getByRole("textbox")).toHaveValue("Initial text");
    });

    it("supports multiline text", async () => {
        const user = userEvent.setup();
        render(<Textarea />);

        const textarea = screen.getByRole("textbox");

        await user.type(textarea, "First line{Enter}Second line");

        expect(textarea).toHaveValue("First line\nSecond line");
    });

    it("calls onChange when typing", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<Textarea onChange={onChange} />);
        await user.type(screen.getByRole("textbox"), "abc");

        expect(onChange).toHaveBeenCalledTimes(3);
    });

    it("supports a controlled value", () => {
        const { rerender } = render(
            <Textarea value="First" onChange={vi.fn()} />
        );

        expect(screen.getByRole("textbox")).toHaveValue("First");

        rerender(<Textarea value="Second" onChange={vi.fn()} />);

        expect(screen.getByRole("textbox")).toHaveValue("Second");
    });

    it("supports required fields", () => {
        render(<Textarea label="Message" required />);

        expect(screen.getByRole("textbox")).toBeRequired();
        expect(screen.getByText("*")).toBeInTheDocument();
    });

    it("supports disabled fields", () => {
        render(<Textarea disabled />);

        expect(screen.getByRole("textbox")).toBeDisabled();
    });

    it("supports read-only fields", async () => {
        const user = userEvent.setup();

        render(<Textarea readOnly defaultValue="Original" />);

        const textarea = screen.getByRole("textbox");
        await user.type(textarea, "Changed");

        expect(textarea).toHaveValue("Original");
    });

    it("displays accessible helper text", () => {
        render(<Textarea helperText="Maximum 500 characters" />);

        expect(screen.getByRole("textbox")).toHaveAccessibleDescription(
            "Maximum 500 characters"
        );
    });

    it("displays an accessible error", () => {
        render(<Textarea error="Message is required" />);

        const textarea = screen.getByRole("textbox");

        expect(textarea).toHaveAttribute("aria-invalid", "true");
        expect(textarea).toHaveAccessibleDescription(
            "Message is required"
        );
        expect(textarea).toHaveClass("border-red-600");
    });

    it("associates both helper text and error", () => {
        render(
            <Textarea
                helperText="Enter a message"
                error="Message is too short"
            />
        );

        expect(screen.getByRole("textbox")).toHaveAccessibleDescription(
            "Enter a message Message is too short"
        );
    });

    it("uses vertical resizing by default", () => {
        render(<Textarea />);

        expect(screen.getByRole("textbox")).toHaveClass("resize-y");
    });

    it.each([
        { resize: "none", expectedClass: "resize-none" },
        { resize: "vertical", expectedClass: "resize-y" },
        { resize: "horizontal", expectedClass: "resize-x" },
        { resize: "both", expectedClass: "resize" },
    ] as const)(
        "supports $resize resizing",
        ({ resize, expectedClass }) => {
            render(<Textarea resize={resize} />);

            expect(screen.getByRole("textbox")).toHaveClass(
                expectedClass
            );
        }
    );

    it.each([
        { size: "sm", expectedClass: "text-sm" },
        { size: "md", expectedClass: "text-base" },
        { size: "lg", expectedClass: "text-lg" },
    ] as const)("renders $size size", ({ size, expectedClass }) => {
        render(<Textarea size={size} />);

        expect(screen.getByRole("textbox")).toHaveClass(expectedClass);
    });

    it("enforces maximum length when typing", async () => {
        const user = userEvent.setup();

        render(<Textarea maxLength={5} />);

        const textarea = screen.getByRole("textbox");
        await user.type(textarea, "123456789");

        expect(textarea).toHaveValue("12345");
    });

    it("accepts custom classes and HTML attributes", () => {
        render(
            <Textarea
                className="custom-textarea"
                name="description"
                minLength={10}
            />
        );

        const textarea = screen.getByRole("textbox");

        expect(textarea).toHaveClass("custom-textarea");
        expect(textarea).toHaveAttribute("name", "description");
        expect(textarea).toHaveAttribute("minlength", "10");
    });

    it("can receive keyboard focus", async () => {
        const user = userEvent.setup();
        render(<Textarea />);

        await user.tab();

        expect(screen.getByRole("textbox")).toHaveFocus();
    });
});

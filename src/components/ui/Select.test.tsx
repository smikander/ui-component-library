
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Select from "./Select";

const options = [
    { value: "fi", label: "Finland" },
    { value: "se", label: "Sweden" },
    { value: "no", label: "Norway" },
];

describe("Select", () => {
    it("renders a combobox", () => {
        render(<Select options={options} />);

        expect(screen.getByRole("combobox")).toBeInTheDocument();
    });

    it("renders all options", () => {
        render(<Select options={options} />);

        expect(screen.getAllByRole("option")).toHaveLength(3);
    });

    it("renders option labels and values", () => {
        render(<Select options={options} />);

        expect(
            screen.getByRole("option", { name: "Finland" })
        ).toHaveValue("fi");
    });

    it("associates the label with the select", () => {
        render(<Select label="Country" options={options} />);

        expect(screen.getByLabelText("Country")).toBeInTheDocument();
    });

    it("supports a custom id", () => {
        render(
            <Select
                label="Country"
                id="country"
                options={options}
            />
        );

        expect(screen.getByLabelText("Country")).toHaveAttribute(
            "id", "country"
        );
    });

    it("supports a placeholder", () => {
        render(
            <Select
                options={options}
                placeholder="Select country"
            />
        );

        expect(screen.getByRole("combobox")).toHaveValue("");
        expect(
            screen.getByRole("option", { name: "Select country" })
        ).toBeInTheDocument();
    });

    it("disables the placeholder when required", () => {
        render(
            <Select
                options={options}
                placeholder="Select country"
                required
            />
        );

        expect(
            screen.getByRole("option", { name: "Select country" })
        ).toBeDisabled();
    });

    it("allows returning to an optional placeholder", async () => {
        const user = userEvent.setup();

        render(
            <Select
                options={options}
                placeholder="Select country"
            />
        );

        const select = screen.getByRole("combobox");

        await user.selectOptions(select, "fi");
        await user.selectOptions(select, "");

        expect(select).toHaveValue("");
    });

    it("supports a default value", () => {
        render(<Select options={options} defaultValue="se" />);

        expect(screen.getByRole("combobox")).toHaveValue("se");
    });

    it("supports a default value with a placeholder", () => {
        render(
            <Select
                options={options}
                placeholder="Select country"
                defaultValue="no"
            />
        );

        expect(screen.getByRole("combobox")).toHaveValue("no");
    });

    it("supports a controlled value", () => {
        const { rerender } = render(
            <Select
                options={options}
                value="fi"
                onChange={vi.fn()}
            />
        );

        expect(screen.getByRole("combobox")).toHaveValue("fi");

        rerender(
            <Select
                options={options}
                value="se"
                onChange={vi.fn()}
            />
        );

        expect(screen.getByRole("combobox")).toHaveValue("se");
    });

    it("allows selecting an option", async () => {
        const user = userEvent.setup();

        render(<Select options={options} />);

        const select = screen.getByRole("combobox");
        await user.selectOptions(select, "no");

        expect(select).toHaveValue("no");
    });

    it("calls onChange when selection changes", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<Select options={options} onChange={onChange} />);

        await user.selectOptions(
            screen.getByRole("combobox"),
            "se"
        );

        expect(onChange).toHaveBeenCalledTimes(1);
    });

    it("supports disabled options", () => {
        render(
            <Select
                options={[
                    ...options,
                    {
                        value: "dk",
                        label: "Denmark",
                        disabled: true,
                    },
                ]}
            />
        );

        expect(
            screen.getByRole("option", { name: "Denmark" })
        ).toBeDisabled();
    });

    it("prevents selecting disabled options", async () => {
        const user = userEvent.setup();

        render(
            <Select
                options={[
                    ...options,
                    {
                        value: "dk",
                        label: "Denmark",
                        disabled: true,
                    },
                ]}
                defaultValue="fi"
            />
        );

        const select = screen.getByRole("combobox");
        await user.selectOptions(select, "dk");

        expect(select).toHaveValue("fi");
    });

    it("supports disabled fields", () => {
        render(<Select options={options} disabled />);

        expect(screen.getByRole("combobox")).toBeDisabled();
    });

    it("supports required fields", () => {
        render(<Select label="Country" options={options} required />);

        expect(screen.getByRole("combobox")).toBeRequired();
        expect(screen.getByText("*")).toBeInTheDocument();
    });

    it("is invalid when a required selection is empty", () => {
        render(
            <Select
                options={options}
                placeholder="Select country"
                required
            />
        );

        expect(screen.getByRole("combobox")).toBeInvalid();
    });

    it("becomes valid after selecting a required option", async () => {
        const user = userEvent.setup();

        render(
            <Select
                options={options}
                placeholder="Select country"
                required
            />
        );

        const select = screen.getByRole("combobox");
        await user.selectOptions(select, "fi");

        expect(select).toBeValid();
    });

    it("handles an empty options array", () => {
        render(<Select options={[]} />);

        expect(screen.getByRole("combobox")).toBeInTheDocument();
        expect(screen.queryAllByRole("option")).toHaveLength(0);
    });

    it("displays accessible helper text", () => {
        render(
            <Select
                options={options}
                helperText="Select your country"
            />
        );

        expect(screen.getByRole("combobox")).toHaveAccessibleDescription(
            "Select your country"
        );
    });

    it("displays an accessible error", () => {
        render(
            <Select
                options={options}
                error="Country is required"
            />
        );

        const select = screen.getByRole("combobox");

        expect(select).toHaveAttribute("aria-invalid", "true");
        expect(select).toHaveAccessibleDescription("Country is required");
        expect(select).toHaveClass("border-red-600");
    });

    it.each([
        { size: "sm", expectedClass: "text-sm" },
        { size: "md", expectedClass: "text-base" },
        { size: "lg", expectedClass: "text-lg" },
    ] as const)("renders $size size", ({ size, expectedClass }) => {
        render(<Select options={options} size={size} />);

        expect(screen.getByRole("combobox")).toHaveClass(expectedClass);
    });

    it("accepts custom classes and HTML attributes", () => {
        render(
            <Select
                options={options}
                className="custom-select"
                name="country"
                autoComplete="country"
            />
        );

        const select = screen.getByRole("combobox");

        expect(select).toHaveClass("custom-select");
        expect(select).toHaveAttribute("name", "country");
        expect(select).toHaveAttribute("autocomplete", "country");
    });

    it("can receive keyboard focus", async () => {
        const user = userEvent.setup();
        render(<Select options={options} />);

        await user.tab();

        expect(screen.getByRole("combobox")).toHaveFocus();
    });
});

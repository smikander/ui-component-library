
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import RadioGroup from "./RadioGroup";

const options = [
    { value: "light", label: "Light" },
    { value: "dark", label: "Dark" },
    { value: "system", label: "System" },
];

describe("RadioGroup", () => {
    it("renders an accessible group", () => {
        render(<RadioGroup label="Theme" options={options} />);

        expect(
            screen.getByRole("group", { name: "Theme" })
        ).toBeInTheDocument();
    });

    it("renders all radio options", () => {
        render(<RadioGroup label="Theme" options={options} />);

        expect(screen.getAllByRole("radio")).toHaveLength(3);
    });

    it("associates labels with radio inputs", () => {
        render(<RadioGroup label="Theme" options={options} />);

        expect(
            screen.getByRole("radio", { name: "Light" })
        ).toBeInTheDocument();
    });

    it("has no selection by default", () => {
        render(<RadioGroup label="Theme" options={options} />);

        screen.getAllByRole("radio").forEach((radio) => {
            expect(radio).not.toBeChecked();
        });
    });

    it("supports a default value", () => {
        render(
            <RadioGroup
                label="Theme"
                options={options}
                defaultValue="dark"
            />
        );

        expect(screen.getByLabelText("Dark")).toBeChecked();
    });

    it("allows selecting an option", async () => {
        const user = userEvent.setup();

        render(<RadioGroup label="Theme" options={options} />);

        await user.click(screen.getByLabelText("Light"));

        expect(screen.getByLabelText("Light")).toBeChecked();
    });

    it("allows only one selected option", async () => {
        const user = userEvent.setup();

        render(<RadioGroup label="Theme" options={options} />);

        await user.click(screen.getByLabelText("Light"));
        await user.click(screen.getByLabelText("Dark"));

        expect(screen.getByLabelText("Light")).not.toBeChecked();
        expect(screen.getByLabelText("Dark")).toBeChecked();
    });

    it("calls onChange with the selected value", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(
            <RadioGroup
                label="Theme"
                options={options}
                onChange={onChange}
            />
        );

        await user.click(screen.getByLabelText("Dark"));

        expect(onChange).toHaveBeenCalledWith("dark");
    });

    it("supports a controlled value", () => {
        const { rerender } = render(
            <RadioGroup
                label="Theme"
                options={options}
                value="light"
                onChange={vi.fn()}
            />
        );

        expect(screen.getByLabelText("Light")).toBeChecked();

        rerender(
            <RadioGroup
                label="Theme"
                options={options}
                value="dark"
                onChange={vi.fn()}
            />
        );

        expect(screen.getByLabelText("Dark")).toBeChecked();
        expect(screen.getByLabelText("Light")).not.toBeChecked();
    });

    it("supports disabled options", () => {
        render(
            <RadioGroup
                label="Theme"
                options={[
                    ...options,
                    {
                        value: "custom",
                        label: "Custom",
                        disabled: true,
                    },
                ]}
            />
        );

        expect(screen.getByLabelText("Custom")).toBeDisabled();
    });

    it("does not select a disabled option", async () => {
        const user = userEvent.setup();

        render(
            <RadioGroup
                label="Theme"
                options={[
                    {
                        value: "custom",
                        label: "Custom",
                        disabled: true,
                    },
                ]}
            />
        );

        await user.click(screen.getByLabelText("Custom"));

        expect(screen.getByLabelText("Custom")).not.toBeChecked();
    });

    it("supports a disabled group", () => {
        render(
            <RadioGroup
                label="Theme"
                options={options}
                disabled
            />
        );

        screen.getAllByRole("radio").forEach((radio) => {
            expect(radio).toBeDisabled();
        });
    });

    it("supports required selection", () => {
        render(
            <RadioGroup
                label="Theme"
                options={options}
                required
            />
        );

        screen.getAllByRole("radio").forEach((radio) => {
            expect(radio).toBeRequired();
        });
    });

    it("is invalid when a required selection is missing", () => {
        render(
            <RadioGroup
                label="Theme"
                options={options}
                required
            />
        );

        expect(screen.getByLabelText("Light")).toBeInvalid();
    });

    it("becomes valid after selecting an option", async () => {
        const user = userEvent.setup();

        render(
            <RadioGroup
                label="Theme"
                options={options}
                required
            />
        );

        await user.click(screen.getByLabelText("Light"));

        expect(screen.getByLabelText("Light")).toBeValid();
    });

    it("uses the same name for all radio inputs", () => {
        render(
            <RadioGroup
                label="Theme"
                options={options}
                name="theme"
            />
        );

        screen.getAllByRole("radio").forEach((radio) => {
            expect(radio).toHaveAttribute("name", "theme");
        });
    });

    it("generates separate names for separate groups", () => {
        render(
            <>
                <RadioGroup label="First" options={options} />
                <RadioGroup label="Second" options={options} />
            </>
        );

        const radios = screen.getAllByRole("radio");

        expect(radios[0].getAttribute("name")).not.toBe(
            radios[3].getAttribute("name")
        );
    });

    it("displays accessible helper text", () => {
        render(
            <RadioGroup
                label="Theme"
                options={options}
                helperText="Choose your preferred theme"
            />
        );

        expect(screen.getByRole("group"))
            .toHaveAccessibleDescription(
                "Choose your preferred theme"
            );
    });

    it("displays an accessible error", () => {
        render(
            <RadioGroup
                label="Theme"
                options={options}
                error="Selection is required"
            />
        );

        const group = screen.getByRole("group");

        expect(group).toHaveAttribute("aria-invalid", "true");
        expect(group).toHaveAccessibleDescription(
            "Selection is required"
        );
    });

    it.each([
        { orientation: "vertical", expectedClass: "flex-col" },
        { orientation: "horizontal", expectedClass: "flex-row" },
    ] as const)(
        "supports $orientation orientation",
        ({ orientation, expectedClass }) => {
            render(
                <RadioGroup
                    label="Theme"
                    options={options}
                    orientation={orientation}
                />
            );

            expect(
                screen.getByLabelText("Light")
                    .parentElement?.parentElement
            ).toHaveClass(expectedClass);
        }
    );

    it("handles an empty options array", () => {
        render(<RadioGroup label="Theme" options={[]} />);

        expect(screen.getByRole("group")).toBeInTheDocument();
        expect(screen.queryAllByRole("radio")).toHaveLength(0);
    });

    it("supports custom HTML attributes", () => {
        render(
            <RadioGroup
                label="Theme"
                options={options}
                id="theme-group"
                className="custom-group"
            />
        );

        const group = screen.getByRole("group");

        expect(group).toHaveAttribute("id", "theme-group");
        expect(group).toHaveClass("custom-group");
    });

    it("supports keyboard navigation with arrow keys", async () => {
        const user = userEvent.setup();

        render(
            <RadioGroup
                label="Theme"
                options={options}
                defaultValue="light"
            />
        );

        await user.tab();

        expect(screen.getByLabelText("Light")).toHaveFocus();

        await user.keyboard("{ArrowDown}");

        expect(screen.getByLabelText("Dark")).toHaveFocus();
        expect(screen.getByLabelText("Dark")).toBeChecked();
    });
});

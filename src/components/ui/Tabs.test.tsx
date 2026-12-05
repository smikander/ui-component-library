
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Tabs from "./Tabs";

const items = [
    {
        value: "overview",
        label: "Overview",
        content: "Overview content",
    },
    {
        value: "settings",
        label: "Settings",
        content: "Settings content",
    },
    {
        value: "activity",
        label: "Activity",
        content: "Activity content",
    },
];

describe("Tabs", () => {
    it("renders a tablist", () => {
        render(<Tabs items={items} />);

        expect(screen.getByRole("tablist"))
            .toBeInTheDocument();
    });

    it("renders all tabs", () => {
        render(<Tabs items={items} />);

        expect(screen.getAllByRole("tab"))
            .toHaveLength(3);
    });

    it("supports an accessible tablist label", () => {
        render(
            <Tabs items={items} label="Account navigation" />
        );

        expect(
            screen.getByRole("tablist", {
                name: "Account navigation",
            })
        ).toBeInTheDocument();
    });

    it("selects the first tab by default", () => {
        render(<Tabs items={items} />);

        expect(
            screen.getByRole("tab", { name: "Overview" })
        ).toHaveAttribute("aria-selected", "true");
    });

    it("displays the active panel", () => {
        render(<Tabs items={items} />);

        expect(screen.getByRole("tabpanel"))
            .toHaveTextContent("Overview content");
    });

    it("hides inactive panels", () => {
        render(<Tabs items={items} />);

        expect(screen.getByText("Settings content"))
            .not.toBeVisible();
    });

    it("supports a default value", () => {
        render(
            <Tabs items={items} defaultValue="settings" />
        );

        expect(screen.getByRole("tabpanel"))
            .toHaveTextContent("Settings content");
    });

    it("changes the active tab when clicked", async () => {
        const user = userEvent.setup();

        render(<Tabs items={items} />);

        await user.click(
            screen.getByRole("tab", { name: "Settings" })
        );

        expect(screen.getByRole("tabpanel"))
            .toHaveTextContent("Settings content");
    });

    it("updates aria-selected when switching tabs", async () => {
        const user = userEvent.setup();

        render(<Tabs items={items} />);

        await user.click(
            screen.getByRole("tab", { name: "Activity" })
        );

        expect(
            screen.getByRole("tab", { name: "Overview" })
        ).toHaveAttribute("aria-selected", "false");

        expect(
            screen.getByRole("tab", { name: "Activity" })
        ).toHaveAttribute("aria-selected", "true");
    });

    it("calls onChange with the selected value", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(
            <Tabs items={items} onChange={onChange} />
        );

        await user.click(
            screen.getByRole("tab", { name: "Settings" })
        );

        expect(onChange).toHaveBeenCalledWith("settings");
    });

    it("does not call onChange for the active tab", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(
            <Tabs items={items} onChange={onChange} />
        );

        await user.click(
            screen.getByRole("tab", { name: "Overview" })
        );

        expect(onChange).not.toHaveBeenCalled();
    });

    it("supports controlled selection", () => {
        const { rerender } = render(
            <Tabs items={items} value="overview" />
        );

        expect(screen.getByRole("tabpanel"))
            .toHaveTextContent("Overview content");

        rerender(
            <Tabs items={items} value="activity" />
        );

        expect(screen.getByRole("tabpanel"))
            .toHaveTextContent("Activity content");
    });

    it("does not change controlled selection internally", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(
            <Tabs
                items={items}
                value="overview"
                onChange={onChange}
            />
        );

        await user.click(
            screen.getByRole("tab", { name: "Settings" })
        );

        expect(onChange).toHaveBeenCalledWith("settings");

        expect(screen.getByRole("tabpanel"))
            .toHaveTextContent("Overview content");
    });

    it("supports disabled tabs", () => {
        render(
            <Tabs
                items={[
                    ...items,
                    {
                        value: "disabled",
                        label: "Disabled",
                        content: "Disabled content",
                        disabled: true,
                    },
                ]}
            />
        );

        expect(
            screen.getByRole("tab", { name: "Disabled" })
        ).toBeDisabled();
    });

    it("selects the first enabled tab", () => {
        render(
            <Tabs
                items={[
                    { ...items[0], disabled: true },
                    items[1],
                    items[2],
                ]}
            />
        );

        expect(screen.getByRole("tabpanel"))
            .toHaveTextContent("Settings content");
    });

    it("handles an invalid default value", () => {
        render(
            <Tabs items={items} defaultValue="invalid" />
        );

        expect(screen.getByRole("tabpanel"))
            .toHaveTextContent("Overview content");
    });

    it("handles an empty items array", () => {
        render(<Tabs items={[]} />);

        expect(screen.getByRole("tablist"))
            .toBeInTheDocument();

        expect(screen.queryAllByRole("tab"))
            .toHaveLength(0);
    });

    it("handles all tabs being disabled", () => {
        render(
            <Tabs
                items={items.map((item) => ({
                    ...item,
                    disabled: true,
                }))}
            />
        );

        expect(screen.queryByRole("tabpanel"))
            .not.toBeInTheDocument();
    });

    it("associates tabs with their panels", () => {
        render(<Tabs items={items} />);

        const tab = screen.getByRole("tab", {
            name: "Overview",
        });

        const panel = screen.getByRole("tabpanel");

        expect(tab).toHaveAttribute(
            "aria-controls",
            panel.id
        );

        expect(panel).toHaveAttribute(
            "aria-labelledby",
            tab.id
        );
    });

    it("only makes the active tab tabbable", () => {
        render(<Tabs items={items} />);

        const tabs = screen.getAllByRole("tab");

        expect(tabs[0]).toHaveAttribute("tabindex", "0");
        expect(tabs[1]).toHaveAttribute("tabindex", "-1");
        expect(tabs[2]).toHaveAttribute("tabindex", "-1");
    });

    it("supports ArrowRight navigation", async () => {
        const user = userEvent.setup();

        render(<Tabs items={items} />);

        await user.tab();
        await user.keyboard("{ArrowRight}");

        expect(
            screen.getByRole("tab", { name: "Settings" })
        ).toHaveFocus();

        expect(screen.getByRole("tabpanel"))
            .toHaveTextContent("Settings content");
    });

    it("supports ArrowLeft navigation", async () => {
        const user = userEvent.setup();

        render(
            <Tabs items={items} defaultValue="settings" />
        );

        await user.tab();
        await user.keyboard("{ArrowLeft}");

        expect(
            screen.getByRole("tab", { name: "Overview" })
        ).toHaveFocus();
    });

    it("wraps keyboard navigation forwards", async () => {
        const user = userEvent.setup();

        render(
            <Tabs items={items} defaultValue="activity" />
        );

        await user.tab();
        await user.keyboard("{ArrowRight}");

        expect(
            screen.getByRole("tab", { name: "Overview" })
        ).toHaveFocus();
    });

    it("wraps keyboard navigation backwards", async () => {
        const user = userEvent.setup();

        render(<Tabs items={items} />);

        await user.tab();
        await user.keyboard("{ArrowLeft}");

        expect(
            screen.getByRole("tab", { name: "Activity" })
        ).toHaveFocus();
    });

    it("skips disabled tabs during navigation", async () => {
        const user = userEvent.setup();

        render(
            <Tabs
                items={[
                    items[0],
                    { ...items[1], disabled: true },
                    items[2],
                ]}
            />
        );

        await user.tab();
        await user.keyboard("{ArrowRight}");

        expect(
            screen.getByRole("tab", { name: "Activity" })
        ).toHaveFocus();
    });

    it("supports Home navigation", async () => {
        const user = userEvent.setup();

        render(
            <Tabs items={items} defaultValue="activity" />
        );

        await user.tab();
        await user.keyboard("{Home}");

        expect(
            screen.getByRole("tab", { name: "Overview" })
        ).toHaveFocus();
    });

    it("supports End navigation", async () => {
        const user = userEvent.setup();

        render(<Tabs items={items} />);

        await user.tab();
        await user.keyboard("{End}");

        expect(
            screen.getByRole("tab", { name: "Activity" })
        ).toHaveFocus();
    });

    it("supports vertical keyboard navigation", async () => {
        const user = userEvent.setup();

        render(
            <Tabs items={items} orientation="vertical" />
        );

        await user.tab();
        await user.keyboard("{ArrowDown}");

        expect(
            screen.getByRole("tab", { name: "Settings" })
        ).toHaveFocus();

        await user.keyboard("{ArrowUp}");

        expect(
            screen.getByRole("tab", { name: "Overview" })
        ).toHaveFocus();
    });

    it.each(["horizontal", "vertical"] as const)(
        "supports %s orientation",
        (orientation) => {
            render(
                <Tabs
                    items={items}
                    orientation={orientation}
                />
            );

            expect(screen.getByRole("tablist"))
                .toHaveAttribute(
                    "aria-orientation",
                    orientation
                );
        }
    );

    it.each([
        { variant: "underline", expectedClass: "border-primary" },
        { variant: "pills", expectedClass: "bg-primary" },
    ] as const)(
        "supports $variant variant",
        ({ variant, expectedClass }) => {
            render(
                <Tabs items={items} variant={variant} />
            );

            expect(
                screen.getByRole("tab", {
                    name: "Overview",
                })
            ).toHaveClass(expectedClass);
        }
    );

    it("preserves panel state when switching tabs", async () => {
        const user = userEvent.setup();

        render(
            <Tabs
                items={[
                    {
                        ...items[0],
                        content: (
                            <input aria-label="Name" />
                        ),
                    },
                    items[1],
                ]}
            />
        );

        await user.type(
            screen.getByRole("textbox", { name: "Name" }),
            "Example"
        );

        await user.click(
            screen.getByRole("tab", { name: "Settings" })
        );

        await user.click(
            screen.getByRole("tab", { name: "Overview" })
        );

        expect(
            screen.getByRole("textbox", { name: "Name" })
        ).toHaveValue("Example");
    });

    it("supports custom HTML attributes", () => {
        render(
            <Tabs
                items={items}
                id="custom-tabs"
                className="custom-class"
                data-testid="tabs"
            />
        );

        const tabs = screen.getByTestId("tabs");

        expect(tabs).toHaveAttribute("id", "custom-tabs");
        expect(tabs).toHaveClass("custom-class");
    });
});

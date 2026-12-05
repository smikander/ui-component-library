
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Accordion from "./Accordion";

const items = [
    {
        value: "general",
        title: "General",
        content: "General content",
    },
    {
        value: "technical",
        title: "Technical",
        content: "Technical content",
    },
    {
        value: "advanced",
        title: "Advanced",
        content: "Advanced content",
    },
];

describe("Accordion", () => {
    it("renders all item headers", () => {
        render(<Accordion items={items} />);

        expect(screen.getAllByRole("button"))
            .toHaveLength(3);
    });

    it("uses heading level three by default", () => {
        render(<Accordion items={items} />);

        expect(
            screen.getAllByRole("heading", { level: 3 })
        ).toHaveLength(3);
    });

    it.each([2, 3, 4, 5, 6] as const)(
        "supports heading level %s",
        (headingLevel) => {
            render(
                <Accordion
                    items={items}
                    headingLevel={headingLevel}
                />
            );

            expect(
                screen.getAllByRole("heading", {
                    level: headingLevel,
                })
            ).toHaveLength(3);
        }
    );

    it("starts with all items collapsed", () => {
        render(<Accordion items={items} />);

        screen.getAllByRole("button").forEach((button) => {
            expect(button).toHaveAttribute(
                "aria-expanded",
                "false"
            );
        });
    });

    it("hides collapsed content", () => {
        render(<Accordion items={items} />);

        expect(screen.getByText("General content"))
            .not.toBeVisible();
    });

    it("supports default open items", () => {
        render(
            <Accordion
                items={items}
                defaultValue={["general"]}
            />
        );

        expect(screen.getByText("General content"))
            .toBeVisible();
    });

    it("opens an item when clicked", async () => {
        const user = userEvent.setup();

        render(<Accordion items={items} />);

        await user.click(
            screen.getByRole("button", { name: "General" })
        );

        expect(screen.getByText("General content"))
            .toBeVisible();
    });

    it("closes an open item when clicked", async () => {
        const user = userEvent.setup();

        render(
            <Accordion
                items={items}
                defaultValue={["general"]}
            />
        );

        await user.click(
            screen.getByRole("button", { name: "General" })
        );

        expect(screen.getByText("General content"))
            .not.toBeVisible();
    });

    it("updates aria-expanded when toggled", async () => {
        const user = userEvent.setup();

        render(<Accordion items={items} />);

        const button = screen.getByRole("button", {
            name: "General",
        });

        await user.click(button);

        expect(button).toHaveAttribute(
            "aria-expanded",
            "true"
        );

        await user.click(button);

        expect(button).toHaveAttribute(
            "aria-expanded",
            "false"
        );
    });

    it("allows only one open item in single mode", async () => {
        const user = userEvent.setup();

        render(
            <Accordion
                items={items}
                mode="single"
                defaultValue={["general"]}
            />
        );

        await user.click(
            screen.getByRole("button", {
                name: "Technical",
            })
        );

        expect(screen.getByText("General content"))
            .not.toBeVisible();

        expect(screen.getByText("Technical content"))
            .toBeVisible();
    });

    it("allows multiple open items in multiple mode", async () => {
        const user = userEvent.setup();

        render(
            <Accordion
                items={items}
                mode="multiple"
                defaultValue={["general"]}
            />
        );

        await user.click(
            screen.getByRole("button", {
                name: "Technical",
            })
        );

        expect(screen.getByText("General content"))
            .toBeVisible();

        expect(screen.getByText("Technical content"))
            .toBeVisible();
    });

    it("closes only the selected item in multiple mode", async () => {
        const user = userEvent.setup();

        render(
            <Accordion
                items={items}
                mode="multiple"
                defaultValue={["general", "technical"]}
            />
        );

        await user.click(
            screen.getByRole("button", { name: "General" })
        );

        expect(screen.getByText("General content"))
            .not.toBeVisible();

        expect(screen.getByText("Technical content"))
            .toBeVisible();
    });

    it("limits default values in single mode", () => {
        render(
            <Accordion
                items={items}
                defaultValue={["general", "technical"]}
            />
        );

        expect(screen.getByText("General content"))
            .toBeVisible();

        expect(screen.getByText("Technical content"))
            .not.toBeVisible();
    });

    it("calls onChange with the open values", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(
            <Accordion items={items} onChange={onChange} />
        );

        await user.click(
            screen.getByRole("button", { name: "General" })
        );

        expect(onChange).toHaveBeenCalledWith(["general"]);
    });

    it("calls onChange with an empty array when closed", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(
            <Accordion
                items={items}
                defaultValue={["general"]}
                onChange={onChange}
            />
        );

        await user.click(
            screen.getByRole("button", { name: "General" })
        );

        expect(onChange).toHaveBeenCalledWith([]);
    });

    it("supports controlled values", () => {
        const { rerender } = render(
            <Accordion items={items} value={["general"]} />
        );

        expect(screen.getByText("General content"))
            .toBeVisible();

        rerender(
            <Accordion items={items} value={["technical"]} />
        );

        expect(screen.getByText("General content"))
            .not.toBeVisible();

        expect(screen.getByText("Technical content"))
            .toBeVisible();
    });

    it("does not update controlled values internally", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(
            <Accordion
                items={items}
                value={["general"]}
                onChange={onChange}
            />
        );

        await user.click(
            screen.getByRole("button", {
                name: "Technical",
            })
        );

        expect(onChange).toHaveBeenCalledWith(["technical"]);

        expect(screen.getByText("General content"))
            .toBeVisible();
    });

    it("supports disabled items", () => {
        render(
            <Accordion
                items={[
                    { ...items[0], disabled: true },
                    items[1],
                ]}
            />
        );

        expect(
            screen.getByRole("button", { name: "General" })
        ).toBeDisabled();
    });

    it("does not open disabled items", async () => {
        const user = userEvent.setup();

        render(
            <Accordion
                items={[
                    { ...items[0], disabled: true },
                    items[1],
                ]}
            />
        );

        await user.click(
            screen.getByRole("button", { name: "General" })
        );

        expect(screen.getByText("General content"))
            .not.toBeVisible();
    });

    it("keeps an item open when collapsible is false", async () => {
        const user = userEvent.setup();

        render(
            <Accordion
                items={items}
                defaultValue={["general"]}
                collapsible={false}
            />
        );

        await user.click(
            screen.getByRole("button", { name: "General" })
        );

        expect(screen.getByText("General content"))
            .toBeVisible();
    });

    it("opens the first enabled item when required", () => {
        render(
            <Accordion
                items={[
                    { ...items[0], disabled: true },
                    items[1],
                ]}
                collapsible={false}
            />
        );

        expect(screen.getByText("Technical content"))
            .toBeVisible();
    });

    it("marks a non-collapsible header as aria-disabled", () => {
        render(
            <Accordion
                items={items}
                collapsible={false}
            />
        );

        expect(
            screen.getByRole("button", { name: "General" })
        ).toHaveAttribute("aria-disabled", "true");
    });

    it("associates headers with content regions", () => {
        render(
            <Accordion
                items={items}
                defaultValue={["general"]}
            />
        );

        const button = screen.getByRole("button", {
            name: "General",
        });

        const region = screen.getByRole("region", {
            name: "General",
        });

        expect(button).toHaveAttribute(
            "aria-controls",
            region.id
        );

        expect(region).toHaveAttribute(
            "aria-labelledby",
            button.id
        );
    });

    it("supports Enter activation", async () => {
        const user = userEvent.setup();

        render(<Accordion items={items} />);

        await user.tab();
        await user.keyboard("{Enter}");

        expect(screen.getByText("General content"))
            .toBeVisible();
    });

    it("supports Space activation", async () => {
        const user = userEvent.setup();

        render(<Accordion items={items} />);

        await user.tab();
        await user.keyboard(" ");

        expect(screen.getByText("General content"))
            .toBeVisible();
    });

    it("supports ArrowDown navigation", async () => {
        const user = userEvent.setup();

        render(<Accordion items={items} />);

        await user.tab();
        await user.keyboard("{ArrowDown}");

        expect(
            screen.getByRole("button", {
                name: "Technical",
            })
        ).toHaveFocus();
    });

    it("supports ArrowUp navigation", async () => {
        const user = userEvent.setup();

        render(<Accordion items={items} />);

        await user.tab();
        await user.tab();
        await user.keyboard("{ArrowUp}");

        expect(
            screen.getByRole("button", { name: "General" })
        ).toHaveFocus();
    });

    it("wraps keyboard navigation", async () => {
        const user = userEvent.setup();

        render(<Accordion items={items} />);

        await user.tab();
        await user.keyboard("{ArrowUp}");

        expect(
            screen.getByRole("button", { name: "Advanced" })
        ).toHaveFocus();
    });

    it("skips disabled headers during navigation", async () => {
        const user = userEvent.setup();

        render(
            <Accordion
                items={[
                    items[0],
                    { ...items[1], disabled: true },
                    items[2],
                ]}
            />
        );

        await user.tab();
        await user.keyboard("{ArrowDown}");

        expect(
            screen.getByRole("button", { name: "Advanced" })
        ).toHaveFocus();
    });

    it("supports Home navigation", async () => {
        const user = userEvent.setup();

        render(<Accordion items={items} />);

        await user.tab();
        await user.tab();
        await user.keyboard("{Home}");

        expect(
            screen.getByRole("button", { name: "General" })
        ).toHaveFocus();
    });

    it("supports End navigation", async () => {
        const user = userEvent.setup();

        render(<Accordion items={items} />);

        await user.tab();
        await user.keyboard("{End}");

        expect(
            screen.getByRole("button", { name: "Advanced" })
        ).toHaveFocus();
    });

    it("does not open items during arrow navigation", async () => {
        const user = userEvent.setup();

        render(<Accordion items={items} />);

        await user.tab();
        await user.keyboard("{ArrowDown}");

        expect(screen.queryByRole("region"))
            .not.toBeInTheDocument();
    });

    it("handles an empty items array", () => {
        render(<Accordion items={[]} />);

        expect(screen.queryAllByRole("button"))
            .toHaveLength(0);
    });

    it("ignores invalid default values", () => {
        render(
            <Accordion
                items={items}
                defaultValue={["invalid"]}
            />
        );

        expect(screen.queryByRole("region"))
            .not.toBeInTheDocument();
    });

    it.each([
        { variant: "bordered", expectedClass: "divide-y" },
        { variant: "separated", expectedClass: "gap-3" },
    ] as const)(
        "supports $variant variant",
        ({ variant, expectedClass }) => {
            render(
                <Accordion
                    items={items}
                    variant={variant}
                    data-testid="accordion"
                />
            );

            expect(screen.getByTestId("accordion"))
                .toHaveClass(expectedClass);
        }
    );

    it("preserves content state when collapsed", async () => {
        const user = userEvent.setup();

        render(
            <Accordion
                items={[
                    {
                        ...items[0],
                        content: (
                            <input aria-label="Name" />
                        ),
                    },
                ]}
                defaultValue={["general"]}
            />
        );

        await user.type(
            screen.getByRole("textbox", { name: "Name" }),
            "Example"
        );

        const button = screen.getByRole("button", {
            name: "General",
        });

        await user.click(button);
        await user.click(button);

        expect(
            screen.getByRole("textbox", { name: "Name" })
        ).toHaveValue("Example");
    });

    it("supports custom HTML attributes", () => {
        render(
            <Accordion
                items={items}
                id="custom-accordion"
                className="custom-class"
                data-testid="accordion"
            />
        );

        const accordion = screen.getByTestId("accordion");

        expect(accordion).toHaveAttribute(
            "id",
            "custom-accordion"
        );

        expect(accordion).toHaveClass("custom-class");
    });

    it("uses non-submit header buttons", () => {
        render(<Accordion items={items} />);

        screen.getAllByRole("button").forEach((button) => {
            expect(button).toHaveAttribute("type", "button");
        });
    });
});

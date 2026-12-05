
import { describe, it, expect, vi } from "vitest";
import {
    render,
    screen,
    fireEvent,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import DropdownMenu from "./DropdownMenu";

const items = [
    { value: "edit", label: "Edit" },
    { value: "duplicate", label: "Duplicate" },
    { value: "delete", label: "Delete" },
];

describe("DropdownMenu", () => {
    function getTrigger() {
        return screen.getByRole("button", {
            name: "Actions",
        });
    }

    it("renders the trigger", () => {
        render(<DropdownMenu items={items} />);

        expect(getTrigger()).toBeInTheDocument();
    });

    it("is closed by default", () => {
        render(<DropdownMenu items={items} />);

        expect(screen.queryByRole("menu"))
            .not.toBeInTheDocument();

        expect(getTrigger())
            .toHaveAttribute("aria-expanded", "false");
    });

    it("opens when clicked", async () => {
        const user = userEvent.setup();

        render(<DropdownMenu items={items} />);

        await user.click(getTrigger());

        expect(screen.getByRole("menu"))
            .toBeInTheDocument();

        expect(getTrigger())
            .toHaveAttribute("aria-expanded", "true");
    });

    it("renders all menu items", async () => {
        const user = userEvent.setup();

        render(<DropdownMenu items={items} />);

        await user.click(getTrigger());

        expect(screen.getAllByRole("menuitem"))
            .toHaveLength(3);
    });

    it("closes when the trigger is clicked again", async () => {
        const user = userEvent.setup();

        render(<DropdownMenu items={items} />);

        await user.click(getTrigger());
        await user.click(getTrigger());

        expect(screen.queryByRole("menu"))
            .not.toBeInTheDocument();
    });

    it("calls onSelect with the selected value", async () => {
        const user = userEvent.setup();
        const onSelect = vi.fn();

        render(
            <DropdownMenu
                items={items}
                onSelect={onSelect}
            />
        );

        await user.click(getTrigger());

        await user.click(
            screen.getByRole("menuitem", { name: "Edit" })
        );

        expect(onSelect).toHaveBeenCalledWith("edit");
    });

    it("supports individual item callbacks", async () => {
        const user = userEvent.setup();
        const onSelect = vi.fn();

        render(
            <DropdownMenu
                items={[{ ...items[0], onSelect }]}
            />
        );

        await user.click(getTrigger());
        await user.click(screen.getByRole("menuitem"));

        expect(onSelect).toHaveBeenCalledTimes(1);
    });

    it("closes after selecting an item", async () => {
        const user = userEvent.setup();

        render(<DropdownMenu items={items} />);

        await user.click(getTrigger());

        await user.click(
            screen.getByRole("menuitem", { name: "Edit" })
        );

        expect(screen.queryByRole("menu"))
            .not.toBeInTheDocument();
    });

    it("restores focus after selection", async () => {
        const user = userEvent.setup();

        render(<DropdownMenu items={items} />);

        await user.click(getTrigger());

        await user.click(
            screen.getByRole("menuitem", { name: "Edit" })
        );

        expect(getTrigger()).toHaveFocus();
    });

    it("closes on an outside pointer event", async () => {
        const user = userEvent.setup();

        render(
            <>
                <DropdownMenu items={items} />
                <button>Outside</button>
            </>
        );

        await user.click(getTrigger());

        fireEvent.pointerDown(
            screen.getByRole("button", { name: "Outside" })
        );

        expect(screen.queryByRole("menu"))
            .not.toBeInTheDocument();
    });

    it("supports disabled menus", async () => {
        const user = userEvent.setup();

        render(<DropdownMenu items={items} disabled />);

        expect(getTrigger()).toBeDisabled();

        await user.click(getTrigger());

        expect(screen.queryByRole("menu"))
            .not.toBeInTheDocument();
    });

    it("supports disabled menu items", async () => {
        const user = userEvent.setup();

        render(
            <DropdownMenu
                items={[{ ...items[0], disabled: true }]}
            />
        );

        await user.click(getTrigger());

        expect(screen.getByRole("menuitem"))
            .toBeDisabled();
    });

    it("does not select disabled items", async () => {
        const user = userEvent.setup();
        const onSelect = vi.fn();

        render(
            <DropdownMenu
                items={[
                    items[0],
                    { ...items[1], disabled: true },
                ]}
                onSelect={onSelect}
            />
        );

        await user.click(getTrigger());

        await user.click(
            screen.getByRole("menuitem", {
                name: "Duplicate",
            })
        );

        expect(onSelect).not.toHaveBeenCalled();
    });

    it("supports custom trigger labels", () => {
        render(
            <DropdownMenu
                items={items}
                label="More options"
            />
        );

        expect(
            screen.getByRole("button", {
                name: "More options",
            })
        ).toBeInTheDocument();
    });

    it("supports danger items", async () => {
        const user = userEvent.setup();

        render(
            <DropdownMenu
                items={[
                    { ...items[2], variant: "danger" },
                ]}
            />
        );

        await user.click(getTrigger());

        expect(screen.getByRole("menuitem"))
            .toHaveClass("text-red-700");
    });

    it("supports separators", async () => {
        const user = userEvent.setup();

        render(
            <DropdownMenu
                items={[
                    items[0],
                    { ...items[2], separatorBefore: true },
                ]}
            />
        );

        await user.click(getTrigger());

        expect(screen.getByRole("separator"))
            .toBeInTheDocument();
    });

    it.each([
        { align: "left", expectedClass: "left-0" },
        { align: "right", expectedClass: "right-0" },
    ] as const)(
        "supports $align alignment",
        async ({ align, expectedClass }) => {
            const user = userEvent.setup();

            render(
                <DropdownMenu items={items} align={align} />
            );

            await user.click(getTrigger());

            expect(screen.getByRole("menu"))
                .toHaveClass(expectedClass);
        }
    );

    it("opens with Enter", async () => {
        const user = userEvent.setup();

        render(<DropdownMenu items={items} />);

        await user.tab();
        await user.keyboard("{Enter}");

        expect(screen.getByRole("menu"))
            .toBeInTheDocument();
    });

    it("focuses the first item when opened", async () => {
        const user = userEvent.setup();

        render(<DropdownMenu items={items} />);

        await user.click(getTrigger());

        expect(
            screen.getByRole("menuitem", { name: "Edit" })
        ).toHaveFocus();
    });

    it("opens with ArrowDown", async () => {
        const user = userEvent.setup();

        render(<DropdownMenu items={items} />);

        await user.tab();
        await user.keyboard("{ArrowDown}");

        expect(
            screen.getByRole("menuitem", { name: "Edit" })
        ).toHaveFocus();
    });

    it("opens with ArrowUp and focuses the last item", async () => {
        const user = userEvent.setup();

        render(<DropdownMenu items={items} />);

        await user.tab();
        await user.keyboard("{ArrowUp}");

        expect(
            screen.getByRole("menuitem", { name: "Delete" })
        ).toHaveFocus();
    });

    it("supports ArrowDown navigation", async () => {
        const user = userEvent.setup();

        render(<DropdownMenu items={items} />);

        await user.click(getTrigger());
        await user.keyboard("{ArrowDown}");

        expect(
            screen.getByRole("menuitem", {
                name: "Duplicate",
            })
        ).toHaveFocus();
    });

    it("wraps keyboard navigation", async () => {
        const user = userEvent.setup();

        render(<DropdownMenu items={items} />);

        await user.click(getTrigger());
        await user.keyboard("{ArrowUp}");

        expect(
            screen.getByRole("menuitem", { name: "Delete" })
        ).toHaveFocus();
    });

    it("skips disabled items", async () => {
        const user = userEvent.setup();

        render(
            <DropdownMenu
                items={[
                    items[0],
                    { ...items[1], disabled: true },
                    items[2],
                ]}
            />
        );

        await user.click(getTrigger());
        await user.keyboard("{ArrowDown}");

        expect(
            screen.getByRole("menuitem", { name: "Delete" })
        ).toHaveFocus();
    });

    it("supports End and Home navigation", async () => {
        const user = userEvent.setup();

        render(<DropdownMenu items={items} />);

        await user.click(getTrigger());
        await user.keyboard("{End}");

        expect(
            screen.getByRole("menuitem", { name: "Delete" })
        ).toHaveFocus();

        await user.keyboard("{Home}");

        expect(
            screen.getByRole("menuitem", { name: "Edit" })
        ).toHaveFocus();
    });

    it("closes with Escape and restores focus", async () => {
        const user = userEvent.setup();

        render(<DropdownMenu items={items} />);

        await user.click(getTrigger());
        await user.keyboard("{Escape}");

        expect(screen.queryByRole("menu"))
            .not.toBeInTheDocument();

        expect(getTrigger()).toHaveFocus();
    });

    it("supports keyboard selection", async () => {
        const user = userEvent.setup();
        const onSelect = vi.fn();

        render(
            <DropdownMenu
                items={items}
                onSelect={onSelect}
            />
        );

        await user.click(getTrigger());
        await user.keyboard("{Enter}");

        expect(onSelect).toHaveBeenCalledWith("edit");
    });

    it("handles empty menus", async () => {
        const user = userEvent.setup();

        render(<DropdownMenu items={[]} />);

        await user.click(getTrigger());

        expect(screen.getByRole("menu"))
            .toBeInTheDocument();

        expect(screen.queryAllByRole("menuitem"))
            .toHaveLength(0);
    });

    it("supports custom classes", () => {
        render(
            <DropdownMenu
                items={items}
                className="custom-menu"
            />
        );

        expect(getTrigger().parentElement)
            .toHaveClass("custom-menu");
    });
});

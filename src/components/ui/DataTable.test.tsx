
import { describe, it, expect } from "vitest";
import {
    render,
    screen,
    within,
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import DataTable from "./DataTable";
import type { DataTableColumn } from "./DataTable";

interface User {
    id: number;
    name: string;
    age: number;
    active: boolean;
}

const data: User[] = [
    { id: 1, name: "Charlie", age: 35, active: true },
    { id: 2, name: "Alice", age: 28, active: true },
    { id: 3, name: "Bob", age: 42, active: false },
    { id: 4, name: "Diana", age: 31, active: true },
    { id: 5, name: "Emma", age: 24, active: false },
];

const columns: DataTableColumn<User>[] = [
    {
        id: "name",
        header: "Name",
        accessor: (row) => row.name,
        sortable: true,
    },
    {
        id: "age",
        header: "Age",
        accessor: (row) => row.age,
        sortable: true,
        align: "right",
    },
    {
        id: "active",
        header: "Status",
        accessor: (row) => row.active,
        render: (row) => (
            <span>{row.active ? "Active" : "Inactive"}</span>
        ),
        sortable: true,
    },
];

const defaultProps = {
    columns,
    data,
    getRowId: (row: User) => row.id,
};

function getBodyRows() {
    return screen.getAllByRole("row").slice(1);
}

function getNames() {
    return getBodyRows().map(
        (row) => within(row).getAllByRole("cell")[0].textContent
    );
}

describe("DataTable", () => {
    it("renders a semantic table", () => {
        render(<DataTable {...defaultProps} />);

        expect(screen.getByRole("table"))
            .toBeInTheDocument();
    });

    it("supports an accessible caption", () => {
        render(
            <DataTable {...defaultProps} caption="Users" />
        );

        expect(
            screen.getByRole("table", { name: "Users" })
        ).toBeInTheDocument();
    });

    it("renders all column headers", () => {
        render(<DataTable {...defaultProps} />);

        expect(screen.getAllByRole("columnheader"))
            .toHaveLength(3);
    });

    it("renders all data rows by default", () => {
        render(<DataTable {...defaultProps} />);

        expect(getBodyRows()).toHaveLength(5);
    });

    it("renders accessor values", () => {
        render(<DataTable {...defaultProps} />);

        expect(screen.getByText("Charlie"))
            .toBeInTheDocument();

        expect(screen.getByText("35"))
            .toBeInTheDocument();
    });

    it("supports custom cell rendering", () => {
        render(<DataTable {...defaultProps} />);

        expect(screen.getAllByText("Active"))
            .toHaveLength(3);

        expect(screen.getAllByText("Inactive"))
            .toHaveLength(2);
    });

    it("sorts text in ascending order", async () => {
        const user = userEvent.setup();

        render(<DataTable {...defaultProps} />);

        await user.click(
            screen.getByRole("button", { name: "Name" })
        );

        expect(getNames()).toEqual([
            "Alice",
            "Bob",
            "Charlie",
            "Diana",
            "Emma",
        ]);
    });

    it("sorts text in descending order", async () => {
        const user = userEvent.setup();

        render(<DataTable {...defaultProps} />);

        const button = screen.getByRole("button", {
            name: "Name",
        });

        await user.click(button);
        await user.click(button);

        expect(getNames()).toEqual([
            "Emma",
            "Diana",
            "Charlie",
            "Bob",
            "Alice",
        ]);
    });

    it("sorts numbers numerically", async () => {
        const user = userEvent.setup();

        render(<DataTable {...defaultProps} />);

        await user.click(
            screen.getByRole("button", { name: "Age" })
        );

        expect(getNames()).toEqual([
            "Emma",
            "Alice",
            "Diana",
            "Charlie",
            "Bob",
        ]);
    });

    it("sorts boolean values", async () => {
        const user = userEvent.setup();

        render(<DataTable {...defaultProps} />);

        await user.click(
            screen.getByRole("button", { name: "Status" })
        );

        expect(getNames()).toEqual([
            "Bob",
            "Emma",
            "Charlie",
            "Alice",
            "Diana",
        ]);
    });

    it("updates aria-sort", async () => {
        const user = userEvent.setup();

        render(<DataTable {...defaultProps} />);

        const header = screen.getByRole("columnheader", {
            name: "Name",
        });

        expect(header).toHaveAttribute("aria-sort", "none");

        const button = within(header).getByRole("button");

        await user.click(button);

        expect(header)
            .toHaveAttribute("aria-sort", "ascending");

        await user.click(button);

        expect(header)
            .toHaveAttribute("aria-sort", "descending");
    });

    it("does not mutate the original data", async () => {
        const user = userEvent.setup();

        const originalOrder = data.map((row) => row.id);

        render(<DataTable {...defaultProps} />);

        await user.click(
            screen.getByRole("button", { name: "Name" })
        );

        expect(data.map((row) => row.id))
            .toEqual(originalOrder);
    });

    it("supports non-sortable columns", () => {
        render(
            <DataTable
                {...defaultProps}
                columns={[
                    { ...columns[0], sortable: false },
                ]}
            />
        );

        expect(
            screen.queryByRole("button", { name: "Name" })
        ).not.toBeInTheDocument();
    });

    it("does not render search by default", () => {
        render(<DataTable {...defaultProps} />);

        expect(screen.queryByRole("searchbox"))
            .not.toBeInTheDocument();
    });

    it("renders search when enabled", () => {
        render(<DataTable {...defaultProps} searchable />);

        expect(
            screen.getByRole("searchbox", {
                name: "Search table",
            })
        ).toBeInTheDocument();
    });

    it("filters rows by search query", async () => {
        const user = userEvent.setup();

        render(<DataTable {...defaultProps} searchable />);

        await user.type(
            screen.getByRole("searchbox"),
            "Alice"
        );

        expect(getNames()).toEqual(["Alice"]);
    });

    it("supports case-insensitive search", async () => {
        const user = userEvent.setup();

        render(<DataTable {...defaultProps} searchable />);

        await user.type(
            screen.getByRole("searchbox"),
            "ALICE"
        );

        expect(getNames()).toEqual(["Alice"]);
    });

    it("supports numeric search", async () => {
        const user = userEvent.setup();

        render(<DataTable {...defaultProps} searchable />);

        await user.type(
            screen.getByRole("searchbox"),
            "42"
        );

        expect(getNames()).toEqual(["Bob"]);
    });

    it("excludes non-searchable columns", async () => {
        const user = userEvent.setup();

        render(
            <DataTable
                {...defaultProps}
                searchable
                columns={[
                    columns[0],
                    { ...columns[1], searchable: false },
                ]}
            />
        );

        await user.type(
            screen.getByRole("searchbox"),
            "42"
        );

        expect(screen.getByText("No results found."))
            .toBeInTheDocument();
    });

    it("restores rows when search is cleared", async () => {
        const user = userEvent.setup();

        render(<DataTable {...defaultProps} searchable />);

        const search = screen.getByRole("searchbox");

        await user.type(search, "Alice");
        await user.clear(search);

        expect(getBodyRows()).toHaveLength(5);
    });

    it("displays an empty state", () => {
        render(<DataTable {...defaultProps} data={[]} />);

        expect(screen.getByText("No results found."))
            .toBeInTheDocument();
    });

    it("supports a custom empty message", () => {
        render(
            <DataTable
                {...defaultProps}
                data={[]}
                emptyMessage="No users available."
            />
        );

        expect(screen.getByText("No users available."))
            .toBeInTheDocument();
    });

    it("displays a loading state", () => {
        render(<DataTable {...defaultProps} loading />);

        expect(screen.getByRole("table"))
            .toHaveAttribute("aria-busy", "true");

        expect(screen.getByText("Loading data"))
            .toBeInTheDocument();

        expect(screen.queryByText("Charlie"))
            .not.toBeInTheDocument();
    });

    it("limits rows according to page size", () => {
        render(
            <DataTable
                {...defaultProps}
                paginated
                pageSize={2}
            />
        );

        expect(getNames()).toEqual(["Charlie", "Alice"]);
    });

    it("navigates to the next page", async () => {
        const user = userEvent.setup();

        render(
            <DataTable
                {...defaultProps}
                paginated
                pageSize={2}
            />
        );

        await user.click(
            screen.getByRole("button", { name: "Next page" })
        );

        expect(getNames()).toEqual(["Bob", "Diana"]);
    });

    it("navigates to the previous page", async () => {
        const user = userEvent.setup();

        render(
            <DataTable
                {...defaultProps}
                paginated
                pageSize={2}
            />
        );

        await user.click(
            screen.getByRole("button", { name: "Next page" })
        );

        await user.click(
            screen.getByRole("button", {
                name: "Previous page",
            })
        );

        expect(getNames()).toEqual(["Charlie", "Alice"]);
    });

    it("disables previous on the first page", () => {
        render(
            <DataTable {...defaultProps} paginated />
        );

        expect(
            screen.getByRole("button", {
                name: "Previous page",
            })
        ).toBeDisabled();
    });

    it("disables next on the last page", async () => {
        const user = userEvent.setup();

        render(
            <DataTable
                {...defaultProps}
                paginated
                pageSize={2}
            />
        );

        const next = screen.getByRole("button", {
            name: "Next page",
        });

        await user.click(next);
        await user.click(next);

        expect(next).toBeDisabled();
        expect(getNames()).toEqual(["Emma"]);
    });

    it("displays the current row range", () => {
        render(
            <DataTable
                {...defaultProps}
                paginated
                pageSize={2}
            />
        );

        expect(screen.getByRole("status"))
            .toHaveTextContent("1–2 of 5");
    });

    it("supports changing the page size", async () => {
        const user = userEvent.setup();

        render(
            <DataTable
                {...defaultProps}
                paginated
                pageSize={2}
            />
        );

        await user.selectOptions(
            screen.getByRole("combobox", {
                name: "Rows per page",
            }),
            "5"
        );

        expect(getBodyRows()).toHaveLength(5);
    });

    it("resets pagination when searching", async () => {
        const user = userEvent.setup();

        render(
            <DataTable
                {...defaultProps}
                searchable
                paginated
                pageSize={2}
            />
        );

        await user.click(
            screen.getByRole("button", { name: "Next page" })
        );

        await user.type(
            screen.getByRole("searchbox"),
            "Alice"
        );

        expect(getNames()).toEqual(["Alice"]);

        expect(screen.getByRole("status"))
            .toHaveTextContent("1–1 of 1");
    });

    it("resets pagination when sorting", async () => {
        const user = userEvent.setup();

        render(
            <DataTable
                {...defaultProps}
                paginated
                pageSize={2}
            />
        );

        await user.click(
            screen.getByRole("button", { name: "Next page" })
        );

        await user.click(
            screen.getByRole("button", { name: "Name" })
        );

        expect(getNames()).toEqual(["Alice", "Bob"]);
    });

    it("handles an invalid page size", () => {
        render(
            <DataTable
                {...defaultProps}
                paginated
                pageSize={0}
            />
        );

        expect(getBodyRows()).toHaveLength(5);
    });

    it("supports striped rows", () => {
        render(<DataTable {...defaultProps} striped />);

        expect(getBodyRows()[0])
            .toHaveClass("even:bg-soft/50");
    });

    it("supports column alignment", () => {
        render(<DataTable {...defaultProps} />);

        expect(
            screen.getByRole("columnheader", { name: "Age" })
        ).toHaveClass("text-right");

        expect(screen.getByText("35"))
            .toHaveClass("text-right");
    });

    it("supports custom classes", () => {
        const { container } = render(
            <DataTable
                {...defaultProps}
                className="custom-table"
            />
        );

        expect(container.firstElementChild)
            .toHaveClass("custom-table");
    });

    it("updates when data changes", () => {
        const { rerender } = render(
            <DataTable {...defaultProps} />
        );

        rerender(
            <DataTable
                {...defaultProps}
                data={[data[0]]}
            />
        );

        expect(getNames()).toEqual(["Charlie"]);
    });

    it("adjusts pagination when data shrinks", async () => {
        const user = userEvent.setup();

        const { rerender } = render(
            <DataTable
                {...defaultProps}
                paginated
                pageSize={2}
            />
        );

        await user.click(
            screen.getByRole("button", { name: "Next page" })
        );

        rerender(
            <DataTable
                {...defaultProps}
                data={[data[0]]}
                paginated
                pageSize={2}
            />
        );

        expect(getNames()).toEqual(["Charlie"]);
    });

    it("handles empty paginated data", () => {
        render(
            <DataTable
                {...defaultProps}
                data={[]}
                paginated
            />
        );

        expect(screen.getByRole("status"))
            .toHaveTextContent("0–0 of 0");
    });

    it("supports sorting after filtering", async () => {
        const user = userEvent.setup();

        render(
            <DataTable
                {...defaultProps}
                searchable
                columns={[
                    columns[0],
                    { ...columns[1], searchable: false },
                    { ...columns[2], searchable: false },
                ]}
            />
        );

        await user.type(
            screen.getByRole("searchbox"),
            "a"
        );

        await user.click(
            screen.getByRole("button", { name: "Name" })
        );

        expect(getNames()).toEqual([
            "Alice",
            "Charlie",
            "Diana",
            "Emma",
        ]);
    });
});

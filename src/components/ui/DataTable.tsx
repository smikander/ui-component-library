
import { useMemo, useState } from "react";
import type { ReactNode } from "react";

import Button from "./Button";
import Input from "./Input";
import Select from "./Select";
import Spinner from "./Spinner";

type SortValue = string | number | boolean | null | undefined;
type SortDirection = "asc" | "desc";

export interface DataTableColumn<T> {
    id: string;
    header: string;
    accessor: (row: T) => SortValue;
    render?: (row: T) => ReactNode;
    sortable?: boolean;
    searchable?: boolean;
    align?: "left" | "center" | "right";
}

interface DataTableProps<T> {
    columns: DataTableColumn<T>[];
    data: T[];
    getRowId: (row: T) => string | number;
    caption?: string;
    searchable?: boolean;
    paginated?: boolean;
    pageSize?: number;
    pageSizeOptions?: number[];
    striped?: boolean;
    loading?: boolean;
    emptyMessage?: string;
    className?: string;
}

const alignStyles = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
};

function compareValues(
    first: SortValue,
    second: SortValue
): number {
    if (first == null && second == null) {
        return 0;
    }

    if (first == null) {
        return 1;
    }

    if (second == null) {
        return -1;
    }

    if (
        typeof first === "number" &&
        typeof second === "number"
    ) {
        return first - second;
    }

    if (
        typeof first === "boolean" &&
        typeof second === "boolean"
    ) {
        return Number(first) - Number(second);
    }

    return String(first).localeCompare(
        String(second),
        undefined,
        {
            numeric: true,
            sensitivity: "base",
        }
    );
}

export default function DataTable<T>({
    columns,
    data,
    getRowId,
    caption = "Data table",
    searchable = false,
    paginated = false,
    pageSize = 10,
    pageSizeOptions = [5, 10, 25, 50],
    striped = false,
    loading = false,
    emptyMessage = "No results found.",
    className = "",
}: DataTableProps<T>) {
    const safePageSize =
        Number.isInteger(pageSize) && pageSize > 0
            ? pageSize
            : 10;

    const [query, setQuery] = useState("");
    const [page, setPage] = useState(0);

    const [rowsPerPage, setRowsPerPage] =
        useState(safePageSize);

    const [sort, setSort] = useState<{
        columnId: string;
        direction: SortDirection;
    } | null>(null);

    const filteredData = useMemo(() => {
        const normalizedQuery = searchable
            ? query.trim().toLowerCase()
            : "";

        if (!normalizedQuery) {
            return data;
        }

        return data.filter((row) =>
            columns.some((column) => {
                if (column.searchable === false) {
                    return false;
                }

                const value = column.accessor(row);

                return String(value ?? "")
                    .toLowerCase()
                    .includes(normalizedQuery);
            })
        );
    }, [data, columns, query, searchable]);

    const sortedData = useMemo(() => {
        if (!sort) {
            return filteredData;
        }

        const column = columns.find(
            (item) =>
                item.id === sort.columnId &&
                item.sortable
        );

        if (!column) {
            return filteredData;
        }

        return [...filteredData].sort((first, second) => {
            const result = compareValues(
                column.accessor(first),
                column.accessor(second)
            );

            return sort.direction === "asc"
                ? result
                : -result;
        });
    }, [filteredData, columns, sort]);

    const totalPages = Math.max(
        1,
        Math.ceil(sortedData.length / rowsPerPage)
    );

    const currentPage = Math.min(page, totalPages - 1);

    const visibleData = paginated
        ? sortedData.slice(
              currentPage * rowsPerPage,
              (currentPage + 1) * rowsPerPage
          )
        : sortedData;

    const validPageSizes = [
        ...new Set([
            rowsPerPage,
            ...pageSizeOptions.filter(
                (size) => Number.isInteger(size) && size > 0
            ),
        ]),
    ].sort((first, second) => first - second);

    function handleSort(columnId: string) {
        setSort((previous) => ({
            columnId,
            direction:
                previous?.columnId === columnId &&
                previous.direction === "asc"
                    ? "desc"
                    : "asc",
        }));

        setPage(0);
    }

    const firstRow =
        sortedData.length === 0
            ? 0
            : paginated
                ? currentPage * rowsPerPage + 1
                : 1;

    const lastRow = paginated
        ? Math.min(
              (currentPage + 1) * rowsPerPage,
              sortedData.length
          )
        : sortedData.length;

    return (
        <div className={`space-y-4 ${className}`}>
            {searchable && (
                <div className="max-w-sm">
                    <Input
                        type="search"
                        aria-label="Search table"
                        placeholder="Search..."
                        value={query}
                        onChange={(event) => {
                            setQuery(event.target.value);
                            setPage(0);
                        }}
                    />
                </div>
            )}

            <div
                role="region"
                aria-label={`${caption} scroll area`}
                tabIndex={0}
                className="
                    overflow-x-auto rounded-lg
                    border border-primary/20
                    focus-visible:outline-2
                    focus-visible:outline-primary
                "
            >
                <table
                    aria-busy={loading}
                    className="
                        w-full border-collapse
                        bg-white text-sm text-ink
                    "
                >
                    <caption className="sr-only">
                        {caption}
                    </caption>

                    <thead className="bg-soft text-primary">
                        <tr>
                            {columns.map((column) => {
                                const isSorted =
                                    sort?.columnId === column.id &&
                                    column.sortable;

                                return (
                                    <th
                                        key={column.id}
                                        scope="col"
                                        aria-sort={
                                            column.sortable
                                                ? isSorted
                                                    ? sort.direction === "asc"
                                                        ? "ascending"
                                                        : "descending"
                                                    : "none"
                                                : undefined
                                        }
                                        className={`
                                            whitespace-nowrap
                                            px-4 py-3 font-semibold
                                            ${alignStyles[column.align ?? "left"]}
                                        `}
                                    >
                                        {column.sortable ? (
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleSort(column.id)
                                                }
                                                className="
                                                    inline-flex
                                                    items-center gap-2
                                                    rounded
                                                    hover:text-secondary
                                                    focus-visible:outline-2
                                                    focus-visible:outline-primary
                                                "
                                            >
                                                {column.header}

                                                <span aria-hidden="true">
                                                    {isSorted
                                                        ? sort.direction === "asc"
                                                            ? "↑"
                                                            : "↓"
                                                        : "↕"}
                                                </span>
                                            </button>
                                        ) : (
                                            column.header
                                        )}
                                    </th>
                                );
                            })}
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-primary/10">
                        {loading ? (
                            <tr>
                                <td
                                    colSpan={Math.max(1, columns.length)}
                                    className="px-4 py-10 text-center"
                                >
                                    <Spinner
                                        label="Loading data"
                                        showLabel
                                    />
                                </td>
                            </tr>
                        ) : visibleData.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={Math.max(1, columns.length)}
                                    className="
                                        px-4 py-10 text-center
                                        text-ink/70
                                    "
                                >
                                    {emptyMessage}
                                </td>
                            </tr>
                        ) : (
                            visibleData.map((row) => (
                                <tr
                                    key={getRowId(row)}
                                    className={`
                                        hover:bg-primary/5
                                        ${striped ? "even:bg-soft/50" : ""}
                                    `}
                                >
                                    {columns.map((column) => (
                                        <td
                                            key={column.id}
                                            className={`
                                                px-4 py-3
                                                ${alignStyles[column.align ?? "left"]}
                                            `}
                                        >
                                            {column.render
                                                ? column.render(row)
                                                : String(
                                                      column.accessor(row) ?? ""
                                                  )}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {paginated && !loading && (
                <div
                    className="
                        flex flex-wrap items-center
                        justify-between gap-4
                    "
                >
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-ink/70">
                            Rows per page
                        </span>

                        <div className="w-24">
                            <Select
                                aria-label="Rows per page"
                                size="sm"
                                value={String(rowsPerPage)}
                                options={validPageSizes.map(
                                    (size) => ({
                                        value: String(size),
                                        label: String(size),
                                    })
                                )}
                                onChange={(event) => {
                                    setRowsPerPage(
                                        Number(event.target.value)
                                    );

                                    setPage(0);
                                }}
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <span
                            role="status"
                            className="text-sm text-ink/70"
                        >
                            {firstRow}–{lastRow} of{" "}
                            {sortedData.length}
                        </span>

                        <Button
                            size="sm"
                            variant="outline"
                            aria-label="Previous page"
                            disabled={currentPage === 0}
                            onClick={() =>
                                setPage(
                                    Math.max(0, currentPage - 1)
                                )
                            }
                        >
                            Previous
                        </Button>

                        <Button
                            size="sm"
                            variant="outline"
                            aria-label="Next page"
                            disabled={currentPage >= totalPages - 1}
                            onClick={() =>
                                setPage(
                                    Math.min(
                                        totalPages - 1,
                                        currentPage + 1
                                    )
                                )
                            }
                        >
                            Next
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}

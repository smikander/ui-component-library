
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ProgressBar from "./ProgressBar";

describe("ProgressBar", () => {
    it("renders a progressbar", () => {
        render(<ProgressBar value={50} />);

        expect(screen.getByRole("progressbar")).toBeInTheDocument();
    });

    it("has correct default ARIA values", () => {
        render(<ProgressBar value={50} />);

        const bar = screen.getByRole("progressbar");

        expect(bar).toHaveAttribute("aria-valuemin", "0");
        expect(bar).toHaveAttribute("aria-valuemax", "100");
        expect(bar).toHaveAttribute("aria-valuenow", "50");
    });

    it("supports a custom maximum", () => {
        render(<ProgressBar value={25} max={50} />);

        const bar = screen.getByRole("progressbar");

        expect(bar).toHaveAttribute("aria-valuemax", "50");
        expect(bar).toHaveAttribute("aria-valuenow", "25");
        expect(bar.firstElementChild).toHaveStyle({ width: "50%" });
    });

    it.each([
        { value: -10, expected: 0 },
        { value: 0, expected: 0 },
        { value: 50, expected: 50 },
        { value: 100, expected: 100 },
        { value: 150, expected: 100 },
        { value: NaN, expected: 0 },
        { value: Infinity, expected: 0 },
        { value: -Infinity, expected: 0 },
    ])("handles value $value", ({ value, expected }) => {
        render(<ProgressBar value={value} />);

        const bar = screen.getByRole("progressbar");

        expect(bar).toHaveAttribute(
            "aria-valuenow",
            String(expected)
        );

        expect(bar.firstElementChild).toHaveStyle({
            width: `${expected}%`,
        });
    });

    it.each([0, -100, NaN, Infinity, -Infinity])(
        "handles invalid maximum %s",
        (max) => {
            render(<ProgressBar value={50} max={max} />);

            expect(screen.getByRole("progressbar")).toHaveAttribute(
                "aria-valuemax",
                "100"
            );
        }
    );

    it("does not display percentage by default", () => {
        render(<ProgressBar value={50} />);

        expect(screen.queryByText("50%")).not.toBeInTheDocument();
    });

    it("displays percentage when showLabel is true", () => {
        render(<ProgressBar value={50} showLabel />);

        expect(screen.getByText("50%")).toBeInTheDocument();
    });

    it("rounds displayed percentage", () => {
        render(<ProgressBar value={33.7} showLabel />);

        expect(screen.getByText("34%")).toBeInTheDocument();
    });

    it("supports a custom label", () => {
        render(
            <ProgressBar value={50} label="Download" showLabel />
        );

        expect(screen.getByRole("progressbar")).toHaveAccessibleName(
            "Download"
        );

        expect(screen.getByText("Download")).toBeInTheDocument();
    });

    it.each([
        { variant: "primary", expectedClass: "bg-primary" },
        { variant: "success", expectedClass: "bg-green-600" },
        { variant: "warning", expectedClass: "bg-amber-500" },
        { variant: "danger", expectedClass: "bg-red-600" },
    ] as const)("renders $variant variant", ({ variant, expectedClass }) => {
        render(<ProgressBar value={50} variant={variant} />);

        expect(
            screen.getByRole("progressbar").firstElementChild
        ).toHaveClass(expectedClass);
    });

    it.each([
        { size: "sm", expectedClass: "h-1.5" },
        { size: "md", expectedClass: "h-2.5" },
        { size: "lg", expectedClass: "h-4" },
    ] as const)("renders $size size", ({ size, expectedClass }) => {
        render(<ProgressBar value={50} size={size} />);

        expect(screen.getByRole("progressbar")).toHaveClass(
            expectedClass
        );
    });

    it("accepts custom className and HTML attributes", () => {
        render(
            <ProgressBar
                value={50}
                className="mt-4"
                id="download-progress"
                data-testid="wrapper"
            />
        );

        const wrapper = screen.getByTestId("wrapper");

        expect(wrapper).toHaveClass("mt-4", "w-full");
        expect(wrapper).toHaveAttribute("id", "download-progress");
    });
});

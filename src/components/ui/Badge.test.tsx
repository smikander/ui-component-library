
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Badge from "./Badge";

describe("Badge", () => {
    it("renders badge content", () => {
        render(<Badge>Active</Badge>);

        expect(screen.getByText("Active")).toBeInTheDocument();
    });

    it("renders a span element", () => {
        render(<Badge>Active</Badge>);

        expect(screen.getByText("Active").tagName).toBe("SPAN");
    });

    it("uses primary variant by default", () => {
        render(<Badge>Active</Badge>);

        expect(screen.getByText("Active")).toHaveClass(
            "bg-primary",
            "text-white"
        );
    });

    it("uses medium size by default", () => {
        render(<Badge>Active</Badge>);

        expect(screen.getByText("Active")).toHaveClass(
            "px-3",
            "py-1",
            "text-sm"
        );
    });

    it.each([
        { variant: "primary", classes: ["bg-primary", "text-white"] },
        { variant: "secondary", classes: ["bg-primary/15", "text-primary"] },
        { variant: "success", classes: ["bg-green-100", "text-green-800"] },
        { variant: "warning", classes: ["bg-amber-100", "text-amber-800"] },
        { variant: "danger", classes: ["bg-red-100", "text-red-800"] },
        { variant: "neutral", classes: ["bg-gray-100", "text-gray-700"] },
    ] as const)("renders $variant variant", ({ variant, classes }) => {
        render(<Badge variant={variant}>Status</Badge>);

        expect(screen.getByText("Status")).toHaveClass(...classes);
    });

    it.each([
        { size: "sm", classes: ["px-2", "py-0.5", "text-xs"] },
        { size: "md", classes: ["px-3", "py-1", "text-sm"] },
        { size: "lg", classes: ["px-4", "py-1.5", "text-base"] },
    ] as const)("renders $size size", ({ size, classes }) => {
        render(<Badge size={size}>Status</Badge>);

        expect(screen.getByText("Status")).toHaveClass(...classes);
    });

    it("accepts custom className", () => {
        render(<Badge className="uppercase">Active</Badge>);

        expect(screen.getByText("Active")).toHaveClass(
            "uppercase",
            "bg-primary"
        );
    });

    it("accepts native HTML attributes", () => {
        render(<Badge id="status-badge" title="Current status">Active</Badge>);

        const badge = screen.getByText("Active");

        expect(badge).toHaveAttribute("id", "status-badge");
        expect(badge).toHaveAttribute("title", "Current status");
    });

    it("renders nested React content", () => {
        render(<Badge><strong>Active</strong></Badge>);

        expect(screen.getByText("Active").tagName).toBe("STRONG");
    });
});

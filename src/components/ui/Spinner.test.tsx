
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Spinner from "./Spinner";

describe("Spinner", () => {
    it("renders a status element", () => {
        render(<Spinner />);

        expect(screen.getByRole("status")).toBeInTheDocument();
    });

    it("uses medium size by default", () => {
        render(<Spinner />);

        expect(
            screen.getByRole("status").firstElementChild
        ).toHaveClass("h-6", "w-6", "border-2");
    });

    it("uses primary variant by default", () => {
        render(<Spinner />);

        expect(
            screen.getByRole("status").firstElementChild
        ).toHaveClass("border-t-primary");
    });

    it("provides a default loading label", () => {
        render(<Spinner />);

        expect(screen.getByText("Loading")).toBeInTheDocument();
    });

    it("visually hides the label by default", () => {
        render(<Spinner />);

        expect(screen.getByText("Loading")).toHaveClass("sr-only");
    });

    it("displays the label when requested", () => {
        render(<Spinner showLabel />);

        expect(screen.getByText("Loading")).not.toHaveClass("sr-only");
    });

    it("supports a custom label", () => {
        render(<Spinner label="Saving changes" />);

        expect(screen.getByText("Saving changes")).toBeInTheDocument();
    });

    it.each([
        { size: "sm", classes: ["h-4", "w-4", "border-2"] },
        { size: "md", classes: ["h-6", "w-6", "border-2"] },
        { size: "lg", classes: ["h-10", "w-10", "border-4"] },
        { size: "xl", classes: ["h-14", "w-14", "border-4"] },
    ] as const)("renders $size size", ({ size, classes }) => {
        render(<Spinner size={size} />);

        expect(
            screen.getByRole("status").firstElementChild
        ).toHaveClass(...classes);
    });

    it.each([
        { variant: "primary", expectedClass: "border-t-primary" },
        { variant: "secondary", expectedClass: "border-t-secondary" },
        { variant: "white", expectedClass: "border-t-white" },
    ] as const)("renders $variant variant", ({ variant, expectedClass }) => {
        render(<Spinner variant={variant} />);

        expect(
            screen.getByRole("status").firstElementChild
        ).toHaveClass(expectedClass);
    });

    it("respects reduced motion preference through CSS", () => {
        render(<Spinner />);

        expect(
            screen.getByRole("status").firstElementChild
        ).toHaveClass("motion-safe:animate-spin");
    });

    it("hides the decorative spinner from assistive technology", () => {
        render(<Spinner />);

        expect(
            screen.getByRole("status").firstElementChild
        ).toHaveAttribute("aria-hidden", "true");
    });

    it("accepts custom className and HTML attributes", () => {
        render(<Spinner className="ml-2" id="loading-spinner" />);

        const spinner = screen.getByRole("status");

        expect(spinner).toHaveClass("ml-2", "inline-flex");
        expect(spinner).toHaveAttribute("id", "loading-spinner");
    });
});

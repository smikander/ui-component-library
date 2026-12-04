
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Skeleton from "./Skeleton";

describe("Skeleton", () => {
    it("renders a skeleton element", () => {
        render(<Skeleton data-testid="skeleton" />);

        expect(screen.getByTestId("skeleton")).toBeInTheDocument();
    });

    it("uses text variant by default", () => {
        render(<Skeleton data-testid="skeleton" />);

        expect(screen.getByTestId("skeleton")).toHaveClass("rounded-md");
    });

    it("is hidden from assistive technology", () => {
        render(<Skeleton data-testid="skeleton" />);

        expect(screen.getByTestId("skeleton")).toHaveAttribute(
            "aria-hidden",
            "true"
        );
    });

    it("is animated by default", () => {
        render(<Skeleton data-testid="skeleton" />);

        expect(screen.getByTestId("skeleton")).toHaveClass(
            "motion-safe:animate-pulse"
        );
    });

    it("can disable animation", () => {
        render(<Skeleton animated={false} data-testid="skeleton" />);

        expect(screen.getByTestId("skeleton")).not.toHaveClass(
            "motion-safe:animate-pulse"
        );
    });

    it.each([
        {
            variant: "text",
            expectedClass: "rounded-md",
            width: "100%",
            height: "1rem",
        },
        {
            variant: "rectangle",
            expectedClass: "rounded-lg",
            width: "100%",
            height: "6rem",
        },
        {
            variant: "circle",
            expectedClass: "rounded-full",
            width: "3rem",
            height: "3rem",
        },
    ] as const)(
        "renders $variant variant",
        ({ variant, expectedClass, width, height }) => {
            render(
                <Skeleton variant={variant} data-testid="skeleton" />
            );

            const skeleton = screen.getByTestId("skeleton");

            expect(skeleton).toHaveClass(expectedClass);
            expect(skeleton.style.width).toBe(width);
            expect(skeleton.style.height).toBe(height);
        }
    );

    it("supports string dimensions", () => {
        render(
            <Skeleton
                width="75%"
                height="2rem"
                data-testid="skeleton"
            />
        );

        const skeleton = screen.getByTestId("skeleton");

        expect(skeleton.style.width).toBe("75%");
        expect(skeleton.style.height).toBe("2rem");
    });

    it("supports numeric dimensions", () => {
        render(
            <Skeleton
                width={200}
                height={40}
                data-testid="skeleton"
            />
        );

        expect(screen.getByTestId("skeleton")).toHaveStyle({
            width: "200px",
            height: "40px",
        });
    });

    it("preserves zero dimensions", () => {
        render(
            <Skeleton width={0} height={0} data-testid="skeleton" />
        );

        expect(screen.getByTestId("skeleton")).toHaveStyle({
            width: "0px",
            height: "0px",
        });
    });

    it("accepts custom inline styles", () => {
        render(
            <Skeleton
                style={{ opacity: 0.5 }}
                data-testid="skeleton"
            />
        );

        expect(screen.getByTestId("skeleton")).toHaveStyle({
            opacity: "0.5",
        });
    });

    it("accepts custom className and HTML attributes", () => {
        render(
            <Skeleton
                className="mt-4"
                id="content-placeholder"
                data-testid="skeleton"
            />
        );

        const skeleton = screen.getByTestId("skeleton");

        expect(skeleton).toHaveClass("mt-4", "rounded-md");
        expect(skeleton).toHaveAttribute("id", "content-placeholder");
    });
});

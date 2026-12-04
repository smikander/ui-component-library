
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

import Card, {
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
} from "./Card";

describe("Card", () => {
    it("renders card content", () => {
        render(<Card>Project information</Card>);

        expect(screen.getByText("Project information")).toBeInTheDocument();
    });

    it("uses outlined variant by default", () => {
        render(<Card data-testid="card">Content</Card>);

        expect(screen.getByTestId("card")).toHaveClass(
            "border",
            "border-primary/20",
            "bg-white"
        );
    });

    it.each([
        { variant: "outlined", expectedClass: "border" },
        { variant: "elevated", expectedClass: "shadow-md" },
        { variant: "filled", expectedClass: "bg-soft" },
    ] as const)("renders $variant variant", ({ variant, expectedClass }) => {
        render(<Card variant={variant} data-testid="card">Content</Card>);

        expect(screen.getByTestId("card")).toHaveClass(expectedClass);
    });

    it("accepts custom className", () => {
        render(<Card className="w-full" data-testid="card">Content</Card>);

        expect(screen.getByTestId("card")).toHaveClass(
            "w-full",
            "rounded-xl"
        );
    });

    it("accepts native HTML attributes", () => {
        render(<Card id="project-card" data-testid="card">Content</Card>);

        expect(screen.getByTestId("card")).toHaveAttribute(
            "id",
            "project-card"
        );
    });

    it("renders all card sections together", () => {
        render(
            <Card>
                <CardHeader>
                    <CardTitle>Project overview</CardTitle>
                    <CardDescription>Project description</CardDescription>
                </CardHeader>
                <CardContent>Project content</CardContent>
                <CardFooter>Project footer</CardFooter>
            </Card>
        );

        expect(screen.getByRole("heading", {
            name: "Project overview",
            level: 2,
        })).toBeInTheDocument();

        expect(screen.getByText("Project description")).toBeInTheDocument();
        expect(screen.getByText("Project content")).toBeInTheDocument();
        expect(screen.getByText("Project footer")).toBeInTheDocument();
    });

    it("renders card title as a heading", () => {
        render(<CardTitle>Settings</CardTitle>);

        expect(screen.getByRole("heading", {
            name: "Settings",
            level: 2,
        })).toBeInTheDocument();
    });

    it("renders card description as a paragraph", () => {
        render(<CardDescription>Description</CardDescription>);

        expect(screen.getByText("Description").tagName).toBe("P");
    });

    it("supports interactive content in footer", () => {
        render(
            <CardFooter>
                <button>Save</button>
            </CardFooter>
        );

        expect(screen.getByRole("button", {
            name: "Save",
        })).toBeInTheDocument();
    });

    it.each([
        { Component: CardHeader, name: "header" },
        { Component: CardTitle, name: "title" },
        { Component: CardDescription, name: "description" },
        { Component: CardContent, name: "content" },
        { Component: CardFooter, name: "footer" },
    ])("accepts custom className in $name", ({ Component }) => {
        render(<Component className="custom-class">Test content</Component>);

        expect(screen.getByText("Test content")).toHaveClass("custom-class");
    });
});

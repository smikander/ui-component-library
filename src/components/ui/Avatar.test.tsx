
import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Avatar from "./Avatar";

describe("Avatar", () => {
    it("renders initials from a name", () => {
        render(<Avatar name="Maija Virtanen" />);

        expect(screen.getByText("MV")).toBeInTheDocument();
    });

    it("renders initials from a single name", () => {
        render(<Avatar name="Maija" />);

        expect(screen.getByText("M")).toBeInTheDocument();
    });

    it("handles extra whitespace", () => {
        render(<Avatar name="  Maija   Virtanen  " />);

        expect(screen.getByText("MV")).toBeInTheDocument();
    });

    it("uses uppercase initials", () => {
        render(<Avatar name="maija virtanen" />);

        expect(screen.getByText("MV")).toBeInTheDocument();
    });

    it("uses at most two initials", () => {
        render(<Avatar name="Maija Liisa Virtanen" />);

        expect(screen.getByText("ML")).toBeInTheDocument();
    });

    it("renders fallback when name is missing", () => {
        render(<Avatar />);

        expect(screen.getByText("?")).toBeInTheDocument();
    });

    it("renders fallback when name is empty", () => {
        render(<Avatar name="   " />);

        expect(screen.getByText("?")).toBeInTheDocument();
    });

    it("uses medium size by default", () => {
        render(<Avatar name="Maija" />);

        expect(screen.getByRole("img")).toHaveClass(
            "h-10",
            "w-10",
            "text-sm"
        );
    });

    it("uses circle shape by default", () => {
        render(<Avatar name="Maija" />);

        expect(screen.getByRole("img")).toHaveClass("rounded-full");
    });

    it.each([
        { size: "sm", classes: ["h-7", "w-7", "text-xs"] },
        { size: "md", classes: ["h-10", "w-10", "text-sm"] },
        { size: "lg", classes: ["h-14", "w-14", "text-lg"] },
        { size: "xl", classes: ["h-20", "w-20", "text-xl"] },
    ] as const)("renders $size size", ({ size, classes }) => {
        render(<Avatar size={size} name="Maija" />);

        expect(screen.getByRole("img")).toHaveClass(...classes);
    });

    it("supports square shape", () => {
        render(<Avatar shape="square" name="Maija" />);

        expect(screen.getByRole("img")).toHaveClass("rounded-lg");
    });

    it("renders an image when src is provided", () => {
        const { container } = render(
            <Avatar src="/avatar.jpg" name="Maija Virtanen" />
        );

        const image = container.querySelector("img");

        expect(image).toBeInTheDocument();
        expect(image).toHaveAttribute("src", "/avatar.jpg");
        expect(screen.queryByText("MV")).not.toBeInTheDocument();
    });

    it("renders initials when image loading fails", () => {
        const { container } = render(
            <Avatar src="/missing.jpg" name="Maija Virtanen" />
        );

        const image = container.querySelector("img")!;

        fireEvent.error(image);

        expect(screen.getByText("MV")).toBeInTheDocument();
        expect(container.querySelector("img")).not.toBeInTheDocument();
    });

    it("tries a new image when src changes", () => {
        const { container, rerender } = render(
            <Avatar src="/missing.jpg" name="Maija" />
        );

        fireEvent.error(container.querySelector("img")!);

        rerender(<Avatar src="/new-avatar.jpg" name="Maija" />);

        expect(container.querySelector("img")).toHaveAttribute(
            "src",
            "/new-avatar.jpg"
        );
    });

    it("has an accessible name", () => {
        render(<Avatar name="Maija Virtanen" />);

        expect(screen.getByRole("img")).toHaveAccessibleName(
            "Maija Virtanen"
        );
    });

    it("has a default accessible name", () => {
        render(<Avatar />);

        expect(screen.getByRole("img")).toHaveAccessibleName("User avatar");
    });

    it("accepts custom className", () => {
        render(<Avatar name="Maija" className="ring-2" />);

        expect(screen.getByRole("img")).toHaveClass(
            "ring-2",
            "rounded-full"
        );
    });

    it("accepts native HTML attributes", () => {
        render(<Avatar name="Maija" id="profile-avatar" />);

        expect(screen.getByRole("img")).toHaveAttribute(
            "id",
            "profile-avatar"
        );
    });
});

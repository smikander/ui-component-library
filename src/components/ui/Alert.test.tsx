
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Alert from "./Alert";

describe("Alert", () => {
    it("renders alert content", () => {
        render(<Alert>Information message</Alert>);

        expect(
            screen.getByText("Information message")
        ).toBeInTheDocument();
    });

    it("renders a title", () => {
        render(
            <Alert title="Information">
                A new version is available.
            </Alert>
        );

        expect(
            screen.getByText("Information")
        ).toBeInTheDocument();
    });

    it("does not render a title when omitted", () => {
        render(<Alert>Message</Alert>);

        expect(
            screen.getByRole("status").querySelector("p")
        ).not.toBeInTheDocument();
    });

    it("uses info variant by default", () => {
        render(<Alert>Message</Alert>);

        expect(screen.getByRole("status"))
            .toHaveClass("bg-blue-50");
    });

    it.each([
        { variant: "info", expectedClass: "bg-blue-50" },
        { variant: "success", expectedClass: "bg-green-50" },
        { variant: "warning", expectedClass: "bg-amber-50" },
        { variant: "error", expectedClass: "bg-red-50" },
    ] as const)(
        "supports $variant variant",
        ({ variant, expectedClass }) => {
            render(
                <Alert variant={variant}>Message</Alert>
            );

            const role = variant === "error"
                ? "alert"
                : "status";

            expect(screen.getByRole(role))
                .toHaveClass(expectedClass);
        }
    );

    it("uses alert role for errors", () => {
        render(<Alert variant="error">Error message</Alert>);

        expect(screen.getByRole("alert"))
            .toBeInTheDocument();
    });

    it("renders an icon by default", () => {
        render(<Alert>Message</Alert>);

        expect(
            screen.getByRole("status").querySelector("svg")
        ).toBeInTheDocument();
    });

    it("hides the icon when requested", () => {
        render(<Alert showIcon={false}>Message</Alert>);

        expect(
            screen.getByRole("status").querySelector("svg")
        ).not.toBeInTheDocument();
    });

    it("hides decorative icons from assistive technology", () => {
        render(<Alert>Message</Alert>);

        expect(
            screen.getByRole("status").querySelector("svg")
        ).toHaveAttribute("aria-hidden", "true");
    });

    it("is not dismissible by default", () => {
        render(<Alert>Message</Alert>);

        expect(
            screen.queryByRole("button")
        ).not.toBeInTheDocument();
    });

    it("renders a dismiss button when requested", () => {
        render(<Alert dismissible>Message</Alert>);

        expect(
            screen.getByRole("button", {
                name: "Dismiss alert",
            })
        ).toBeInTheDocument();
    });

    it("dismisses the alert when clicked", async () => {
        const user = userEvent.setup();

        render(<Alert dismissible>Message</Alert>);

        await user.click(
            screen.getByRole("button", {
                name: "Dismiss alert",
            })
        );

        expect(
            screen.queryByRole("status")
        ).not.toBeInTheDocument();
    });

    it("calls onDismiss when dismissed", async () => {
        const user = userEvent.setup();
        const onDismiss = vi.fn();

        render(
            <Alert dismissible onDismiss={onDismiss}>
                Message
            </Alert>
        );

        await user.click(
            screen.getByRole("button", {
                name: "Dismiss alert",
            })
        );

        expect(onDismiss).toHaveBeenCalledTimes(1);
    });

    it("supports custom HTML attributes", () => {
        render(
            <Alert
                id="custom-alert"
                className="custom-class"
            >
                Message
            </Alert>
        );

        const alert = screen.getByRole("status");

        expect(alert).toHaveAttribute("id", "custom-alert");
        expect(alert).toHaveClass("custom-class");
    });

    it("supports nested content", () => {
        render(
            <Alert>
                Please <strong>try again</strong>.
            </Alert>
        );

        expect(screen.getByText("try again").tagName)
            .toBe("STRONG");
    });

    it("supports keyboard dismissal", async () => {
        const user = userEvent.setup();

        render(<Alert dismissible>Message</Alert>);

        await user.tab();

        expect(screen.getByRole("button")).toHaveFocus();

        await user.keyboard("{Enter}");

        expect(
            screen.queryByRole("status")
        ).not.toBeInTheDocument();
    });

    it("does not submit a surrounding form", async () => {
        const user = userEvent.setup();
        const onSubmit = vi.fn();

        render(
            <form onSubmit={onSubmit}>
                <Alert dismissible>Message</Alert>
            </form>
        );

        await user.click(screen.getByRole("button"));

        expect(onSubmit).not.toHaveBeenCalled();
    });
});

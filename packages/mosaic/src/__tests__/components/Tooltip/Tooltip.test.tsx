import * as React from "react";
import { render, cleanup, fireEvent } from "@testing-library/react";
import Tooltip from "@root/components/Tooltip";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useTooltip } from "@root/components/Tooltip";

function TooltipTest({ text }: { text: string }) {
	const { anchorProps, tooltipProps } = useTooltip();

	return (
		<>
			<MoreVertIcon {...anchorProps} />
			<Tooltip {...tooltipProps}>{text}</Tooltip>
		</>
	);
}

function FocusableTooltipTest({ label, text }: { label: string; text: string }) {
	const { anchorProps, tooltipProps } = useTooltip();

	return (
		<>
			<button type="button" {...anchorProps}>{label}</button>
			<Tooltip {...tooltipProps}>{text}</Tooltip>
		</>
	);
}

beforeEach(() => {
	document.createRange = () => ({
		setStart: vi.fn(),
		setEnd: vi.fn(),
		// The types of the common Ancestor Container object in the following line
		// are ignored just for practical purposes to run the test.
		// eslint-disable-next-line @typescript-eslint/ban-ts-comment
		// @ts-ignore
		commonAncestorContainer: {
			nodeName: "BODY",
			ownerDocument: document,
		},
	});
});

afterEach(cleanup);

describe("Tooltip component", () => {
	it("should keep the tooltip mounted and hidden at rest so aria-describedby resolves", () => {
		const tooltip = render(
			<TooltipTest text="Default tooltip test" />,
		);

		const anchor = tooltip.getByTestId("MoreVertIcon");
		const describedById = anchor.getAttribute("aria-describedby");
		expect(describedById).toBeTruthy();

		const tooltipEl = document.getElementById(describedById ?? "");
		expect(tooltipEl).toBeInTheDocument();
		expect(tooltipEl).toHaveAttribute("role", "tooltip");
		expect(tooltipEl).toHaveTextContent("Default tooltip test");
		expect(tooltipEl).not.toBeVisible();
		expect(tooltipEl).toHaveStyle({ display: "none", pointerEvents: "none" });
	});

	it("should expose the tooltip text as the accessible description on first focus without hovering", () => {
		const { getByRole } = render(
			<FocusableTooltipTest label="Back" text="Go back to previous page" />,
		);

		const button = getByRole("button", { name: "Back" });
		button.focus();

		expect(button).toHaveFocus();
		expect(button).toHaveAccessibleDescription("Go back to previous page");
	});

	it("should show on hover and remain mounted but hidden on mouse leave", async () => {
		const tooltip = render(
			<TooltipTest text="Default tooltip test" />,
		);

		const anchor = tooltip.getByTestId("MoreVertIcon");
		const tooltipEl = tooltip.getByTestId("tooltip-test-id");
		expect(tooltipEl).not.toBeVisible();

		fireEvent.mouseEnter(anchor);
		expect(await tooltip.findByText("Default tooltip test")).toBeVisible();

		fireEvent.mouseLeave(anchor);
		expect(tooltipEl).toBeInTheDocument();
		expect(tooltipEl).not.toBeVisible();
	});
});

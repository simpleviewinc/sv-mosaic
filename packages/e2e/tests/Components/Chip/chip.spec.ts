import type { Page } from "@playwright/test";
import { test, expect } from "@playwright/test";
import { ChipPage } from "../../../pages/Components/Chip/ChipPage";
import theme from "@simpleview/sv-mosaic/theme";

test.describe("Components - Chip - Kitchen Sink", () => {
	let page: Page;
	let chipPage: ChipPage;

	test.beforeAll(async ({ browser }) => {
		page = await browser.newPage();
		chipPage = new ChipPage(page);
		await chipPage.visit(chipPage.page_path);
	});

	test.skip("Validate type of Cursor for Chip", async () => {
		const expectedCursorWithOnClick = "pointer";
		const expectedCursorWithoutOnClick = "default";
		expect(await chipPage.getCursorFromElement(chipPage.basicChipWithOnClickNotSelected)).toBe(expectedCursorWithOnClick);
		expect(await chipPage.getCursorFromElement(chipPage.basicChipWithOnClickSelected)).toBe(expectedCursorWithOnClick);
		expect(await chipPage.getCursorFromElement(chipPage.basicChipWithoutOnClickNotSelected)).toBe(expectedCursorWithoutOnClick);
		expect(await chipPage.getCursorFromElement(chipPage.basicChipWithoutOnClickSelected)).toBe(expectedCursorWithoutOnClick);
	});
});

test.describe("Components - Chip - ARIA state and delete button (MOS-1920)", () => {
	test("display-only chip has no aria-selected, aria-pressed, or widget role", async ({ page }) => {
		await page.goto("?id=components-chip--playground&viewMode=story");
		const chip = page.getByTestId("mos:Chip:root");
		await expect(chip).toBeVisible();
		await expect(chip).toHaveText("Label");
		await expect(chip).not.toHaveAttribute("aria-selected");
		await expect(chip).not.toHaveAttribute("aria-pressed");
		await expect(chip).not.toHaveAttribute("role");
	});

	test("interactive chip uses role=button and aria-pressed", async ({ page }) => {
		await page.goto("?id=components-chip--playground&args=clickable:true;selected:false&viewMode=story");
		const unselectedChip = page.getByTestId("mos:Chip:root");
		await expect(unselectedChip).toBeVisible();
		await expect(unselectedChip).toHaveAttribute("role", "button");
		await expect(unselectedChip).toHaveAttribute("aria-pressed", "false");
		await expect(unselectedChip).not.toHaveAttribute("aria-selected");

		await page.goto("?id=components-chip--playground&args=clickable:true;selected:true&viewMode=story");
		const selectedChip = page.getByTestId("mos:Chip:root");
		await expect(selectedChip).toBeVisible();
		await expect(selectedChip).toHaveAttribute("role", "button");
		await expect(selectedChip).toHaveAttribute("aria-pressed", "true");
		await expect(selectedChip).not.toHaveAttribute("aria-selected");
	});

	test("explicitly selected display-only chip exposes visually hidden selected text", async ({ page }) => {
		await page.goto("?id=components-chip--playground&args=clickable:false;selected:true&viewMode=story");
		const chip = page.getByTestId("mos:Chip:root");
		await expect(chip).toBeVisible();
		await expect(chip).toHaveText("Label, selected");
		await expect(chip).not.toHaveAttribute("aria-selected");
		await expect(chip).not.toHaveAttribute("aria-pressed");
		await expect(chip).not.toHaveAttribute("role");
	});

	test("ChipList delete button has accessible name 'Remove <label>'", async ({ page }) => {
		await page.goto("?id=components-chiplist--playground&args=hasOnDelete:true&viewMode=story");
		const chips = page.getByTestId("mos:Chip:root");
		await expect(chips.first()).toBeVisible();
		const count = await chips.count();
		expect(count).toBeGreaterThan(0);
		for (let i = 0; i < count; i++) {
			await expect(chips.nth(i)).not.toHaveAttribute("aria-selected");
		}

		const firstDeleteBtn = page.getByTestId("mos:Chip:deleteIcon").first();
		await expect(firstDeleteBtn).toHaveAttribute("aria-label", "Remove Dog");
	});

	test("FormFieldChips preserves role=option with aria-selected", async ({ page }) => {
		await page.goto("?id=components-form--playground&viewMode=story");
		const options = page.locator('[role="listbox"] [role="option"][data-testid="mos:Chip:root"]');
		await expect(options.first()).toBeVisible({ timeout: 15000 });
		await expect(options.nth(0)).toHaveAttribute("aria-selected", "false");
		await expect(options.nth(1)).toHaveAttribute("aria-selected", "false");

		await options.nth(0).focus();
		await page.keyboard.press("Enter");
		await expect(options.nth(0)).toHaveAttribute("aria-selected", "true");

		await options.nth(1).focus();
		await page.keyboard.press("Enter");
		await expect(options.nth(1)).toHaveAttribute("aria-selected", "true");
		await expect(options.nth(0)).toHaveAttribute("aria-selected", "false");
	});

	test("Kitchen Sink has no horizontal scroll and keeps hidden selected text inside its chip (MOS-2188)", async ({ page }) => {
		await page.setViewportSize({ width: 1280, height: 720 });
		await page.goto("?id=components-chip--kitchen-sink&viewMode=story");
		const chips = page.getByTestId("mos:Chip:root");
		await expect(chips.first()).toBeVisible({ timeout: 15000 });
		await page.evaluate(() => document.fonts.ready);

		const { scrollWidth, clientWidth } = await page.evaluate(() => ({
			scrollWidth: document.documentElement.scrollWidth,
			clientWidth: document.documentElement.clientWidth,
		}));
		expect(scrollWidth).toBeLessThanOrEqual(clientWidth);

		const contained = await chips.evaluateAll((chipEls) => chipEls.flatMap((chip) => (
			Array.from(chip.querySelectorAll("span"))
				.filter((span) => span.textContent === ", selected")
				.map((span) => {
					const inner = span.getBoundingClientRect();
					const outer = chip.getBoundingClientRect();
					return inner.left >= outer.left && inner.right <= outer.right &&
						inner.top >= outer.top && inner.bottom <= outer.bottom;
				})
		)));
		expect(contained.length).toBeGreaterThan(0);
		expect(contained.every(Boolean)).toBe(true);
	});
});

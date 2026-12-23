import type { Dialog, Page } from "@playwright/test";
import { test, expect } from "@playwright/test";
import { DialogPage } from "../../../pages/Components/Dialog/DialogPage";
import theme from "@simpleview/sv-mosaic/theme";
import { ensureRgbCss } from "../../../utils/helpers/color";

test.describe("Components - Dialog - Example", () => {
	let page: Page;
	let dialogPage: DialogPage;

	test.beforeAll(async ({ browser }) => {
		page = await browser.newPage();
		dialogPage = new DialogPage(page);
		await dialogPage.visit(dialogPage.page_path);
	});

	test("Validate Dialog title has almostBlack color.", async () => {
		const expectedColor = ensureRgbCss(theme.color.black);
		const dialogTitle = dialogPage.page.getByRole("heading", { name: "Dialog title" });
		if (!await dialogPage.dialog.isVisible()) {
			await dialogPage.openDialogButton.click();
		}
		await expect(dialogTitle).toBeVisible();
		expect(await dialogPage.getColorFromElement(dialogPage.dialogTitle)).toBe(expectedColor);
	});

	for (const action of ["Apply", "Cancel", "Escape"]) {
		test(`Validate ${action} closes the dialog and returns focus to Open Dialog.`, async () => {
			let browserDialogShown = false;
			const onBrowserDialog = (browserDialog: Dialog) => {
				browserDialogShown = true;
				void browserDialog.dismiss();
			};
			page.on("dialog", onBrowserDialog);

			await dialogPage.visit(dialogPage.page_path);
			await dialogPage.openDialogButton.focus();
			await page.keyboard.press("Enter");
			await expect(dialogPage.dialog).toBeVisible();

			if (action === "Escape") {
				await page.keyboard.press("Escape");
			} else {
				await dialogPage.dialog.getByRole("button", { name: action }).focus();
				await page.keyboard.press("Enter");
			}

			await expect(dialogPage.dialog).toBeHidden();
			expect(browserDialogShown).toBe(false);
			await expect(dialogPage.openDialogButton).toBeFocused();
			if (action === "Apply") {
				await expect(page.getByText("The primary button was clicked.")).toBeVisible();
			}

			page.off("dialog", onBrowserDialog);
		});
	}
});

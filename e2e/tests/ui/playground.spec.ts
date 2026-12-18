import { expect, test } from "../../fixtures";

test.describe("Playwright Practice Playground — All 16 Live Challenges @playground", () => {
  test("automates Dynamic Table, iFrame, Shadow DOM, Dialogs, Upload/Download, Drag & Drop, Multi-Tab, Async Wait, and Challenges 09-16", async ({
    page,
    context,
  }) => {
    await page.goto("/playground");
    await expect(
      page.getByRole("heading", { level: 1, name: /Playwright Practice Playground/i })
    ).toBeVisible();

    await test.step("1. Dynamic Table strict-mode scoping (.filter) & pagination", async () => {
      await expect(page.getByTestId("table-pagination-status")).toContainText(
        "Page 1 of 2"
      );
      await page.getByRole("button", { name: "Next", exact: true }).click();
      await expect(page.getByTestId("table-pagination-status")).toContainText(
        "Page 2 of 2"
      );
      await page.getByRole("button", { name: "Previous", exact: true }).click();
      const row = page.getByRole("row").filter({ hasText: "Checkout API" });
      await row.getByRole("button", { name: "Approve" }).click();
      await expect(row.getByText("Approved", { exact: true })).toBeVisible();
    });

    await test.step("2. Real embedded iFrame via page.frameLocator()", async () => {
      const frame = page.frameLocator(
        'iframe[title="Embedded Verification Frame"]'
      );
      await frame.getByLabel("Verification Code").fill("QE-2026");
      await frame.getByRole("button", { name: "Verify Frame Code" }).click();
      await expect(frame.getByRole("status")).toContainText(
        "Verified inside iframe: QE-2026"
      );
    });

    await test.step("3. Open Shadow DOM automatic piercing", async () => {
      await page.getByLabel("Shadow DOM Token").fill("SHADOW-OK");
      await page.getByRole("button", { name: "Verify Shadow Action" }).click();
      await expect(page.getByText("Shadow DOM verified: SHADOW-OK")).toBeVisible();
    });

    await test.step("4. Native JS prompt dialog via page.once('dialog')", async () => {
      page.once("dialog", async (dialog) => {
        expect(dialog.type()).toBe("prompt");
        await dialog.accept("v2.4.0");
      });
      await page.getByRole("button", { name: "Trigger Prompt" }).click();
      await expect(page.getByTestId("dialog-result")).toContainText(
        "Prompt received: v2.4.0"
      );
    });

    await test.step("5. In-memory file upload & race-free JSON download", async () => {
      await page.getByLabel("Upload QA Artifact File").setInputFiles({
        name: "smoke-summary.txt",
        mimeType: "text/plain",
        buffer: Buffer.from("All Playground challenges verified!"),
      });
      await expect(page.getByTestId("upload-result")).toContainText(
        "smoke-summary.txt"
      );

      const [download] = await Promise.all([
        page.waitForEvent("download"),
        page.getByRole("button", { name: /Download Sample QA Report/i }).click(),
      ]);
      expect(download.suggestedFilename()).toBe("sample-qa-report.json");
    });

    await test.step("6. Drag & Drop Kanban card to Passed column", async () => {
      const card = page.getByTestId("kanban-card-1");
      const passedZone = page.getByTestId("dropzone-done");
      await card.dragTo(passedZone);
      await expect(
        passedZone.getByText("Verify JWT 401/403 RBAC")
      ).toBeVisible();
    });

    await test.step("7. Multi-Tab popup via context.waitForEvent('page')", async () => {
      const [popup] = await Promise.all([
        context.waitForEvent("page"),
        page.getByRole("link", { name: "Open Child Tab Window" }).click(),
      ]);
      await expect(
        popup.getByRole("heading", { name: /Playground Child Window Loaded/i })
      ).toBeVisible();
      await popup.close();
    });

    await test.step("8. Async delayed element with zero waitForTimeout()", async () => {
      await page.getByRole("button", { name: "Start Delayed Job" }).click();
      const confirmBtn = page.getByRole("button", {
        name: "Confirm Async Result",
      });
      await confirmBtn.click();
      await expect(page.getByTestId("async-toast")).toContainText(
        "confirmed cleanly"
      );
    });

    await test.step("9. Form Controls (checkbox, radio, select, multi-select, date, slider)", async () => {
      await page.getByLabel("firefox").check();
      await page.getByLabel("headed").check();
      await page.getByLabel("Environment (Single Select)").selectOption("prod");
      await page.getByLabel("Test Tags (Multi-Select)").selectOption(["@smoke", "@a11y"]);
      await page.getByLabel("Release Date (Date Input)").fill("2026-12-31");
      await page.getByRole("slider", { name: "CI Workers" }).fill("6");
      await expect(page.getByTestId("form-summary")).toContainText("prod");
    });

    await test.step("10. Hover Tooltip & Right-Click Context Menu", async () => {
      await page.getByRole("button", { name: /Hover or Focus/i }).hover();
      await expect(page.getByRole("tooltip")).toBeVisible();
      await page.getByTestId("context-menu-zone").click({ button: "right" });
      await page.getByRole("menuitem", { name: "Run @smoke" }).click();
    });

    await test.step("11. Autocomplete Combobox selection", async () => {
      const combobox = page.getByRole("combobox", { name: /Search QE Tool/i });
      await combobox.fill("Promptfoo");
      await page.getByRole("option", { name: /Promptfoo/i }).click();
      await expect(combobox).toHaveValue(/Promptfoo/i);
    });

    await test.step("12. Accessible Modal Dialog & Live Toast", async () => {
      await page.getByRole("button", { name: "Open QA Sign-Off Modal" }).click();
      const dialog = page.getByRole("dialog", { name: "Release QA Sign-Off" });
      await dialog.getByLabel("Sign-off Note").fill("Approved for prod");
      await dialog.getByRole("button", { name: "Approve Release" }).click();
      await expect(page.getByRole("status").filter({ hasText: "Approved for prod" })).toBeVisible();
    });

    await test.step("13. Double-Click Inline Edit & Disabled/Enabled Gate", async () => {
      await page.getByTestId("dblclick-target").dblclick();
      await page.getByLabel("Inline suite name").fill("Nightly Regression");
      await page.keyboard.press("Enter");
      await expect(page.getByTestId("dblclick-target")).toContainText("Nightly Regression");

      const deployBtn = page.getByRole("button", { name: "Trigger Production Deploy" });
      await expect(deployBtn).toBeDisabled();
      await page.getByLabel(/confirm all CI gates/i).check();
      await expect(deployBtn).toBeEnabled();
    });

    await test.step("14. localStorage & page.route() Network Mock", async () => {
      await page.getByRole("button", { name: "Save to localStorage" }).click();
      await page.getByRole("button", { name: "Read Key" }).click();

      await page.route("**/api/health", (route) =>
        route.fulfill({ status: 200, json: { status: "mocked-ok" } })
      );
      await page.getByRole("button", { name: "Fetch /api/health" }).click();
      await expect(page.getByTestId("api-health-status")).toContainText("mocked-ok");
    });

    await test.step("15. Custom Calendar Date Picker (Month Nav & Day Selection)", async () => {
      await page.getByRole("button", { name: /Open Calendar/i }).click();
      await page.getByRole("button", { name: "Next Month" }).click();
      await page.getByRole("button", { name: "Select 2027-01-15" }).click();
      await expect(page.getByTestId("picked-calendar-date")).toContainText("2027-01-15");
    });

    await test.step("16. Toggle Switch, Form Validation, Interactive SVG & Emulation Target", async () => {
      const gateSwitch = page.getByRole("switch", { name: "Strict WCAG Release Gate" });
      await expect(gateSwitch).toHaveAttribute("aria-checked", "true");
      await gateSwitch.click();
      await expect(gateSwitch).toHaveAttribute("aria-checked", "false");

      await page.getByRole("button", { name: "Validate & Save" }).click();
      await expect(
        page.getByRole("alert").filter({ hasText: "valid QA alert email" })
      ).toBeVisible();
      await page.getByLabel("QA Alert Email").fill("nirmal@nextgenqe.dev");
      await page.getByRole("button", { name: "Validate & Save" }).click();
      await expect(page.getByTestId("email-validation-ok")).toContainText(
        "nirmal@nextgenqe.dev"
      );

      await page.locator('svg circle[aria-label="Stage 3: E2E (99%)"]').click();
      await expect(page.getByTestId("svg-selected-node")).toContainText(
        "Stage 3: E2E (99%)"
      );
      await expect(page.getByTestId("emulation-context-info")).toBeVisible();
    });
  });
});

import { expect, test } from "../../fixtures";

test.describe("Playwright Practice Playground — All 8 Live Challenges @playground", () => {
  test("automates Dynamic Table, iFrame, Shadow DOM, Dialogs, Upload/Download, Drag & Drop, Multi-Tab & Async Wait", async ({
    page,
    context,
  }) => {
    await page.goto("/playground");
    await expect(
      page.getByRole("heading", { level: 1, name: /Playwright Practice Playground/i })
    ).toBeVisible();

    await test.step("1. Dynamic Table strict-mode scoping (.filter)", async () => {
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
  });
});

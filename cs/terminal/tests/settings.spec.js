import { expect, test } from "@playwright/test";

test("the font dropdown and size controls respond to clicks in Edge", async ({ page }) => {
  await page.goto("./");
  await expect(page.getByRole("status")).toHaveText("Linux ready", { timeout: 20_000 });
  await page.getByRole("button", { name: "Settings", exact: true }).click();

  const font = page.getByRole("combobox", { name: "Font", exact: true });
  const dropdown = await font.boundingBox();
  expect(dropdown).not.toBeNull();
  // Click the visible arrow at the right edge, where the original click missed.
  await page.mouse.click(dropdown.x + dropdown.width - 13, dropdown.y + dropdown.height / 2);
  await expect(font).toBeFocused();
  await expect(page.locator("#font-family:open")).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(font).toBeVisible();
  await font.selectOption("courier-prime");

  const terminalText = page.locator(".xterm-rows");
  await expect(terminalText).toHaveCSS("font-family", '"Courier Prime", monospace');
  const frame = await page.locator(".console").boundingBox();
  expect(frame).not.toBeNull();

  const size = page.getByRole("spinbutton", { name: "Font size (px)" });
  await page.getByRole("button", { name: "Increase font size" }).click();
  await expect(size).toHaveValue("16");
  await expect(terminalText).toHaveCSS("font-size", "16px");
  await page.getByRole("button", { name: "Decrease font size" }).click();
  await expect(size).toHaveValue("15");
  await expect(terminalText).toHaveCSS("font-size", "15px");

  await size.click({ position: { x: 12, y: 15 } });
  await expect(size).toBeFocused();
  await size.fill("28");
  await expect(terminalText).toHaveCSS("font-size", "28px");
  const enlarged = await page.locator(".console").boundingBox();
  expect(enlarged).toMatchObject({ width: frame.width, height: frame.height });
  await size.press("Tab");

  const windowSize = page.getByRole("combobox", { name: "Window size" });
  await expect(windowSize).toHaveValue("default");
  await windowSize.selectOption("small");
  const smallFrame = await page.locator(".console").boundingBox();
  expect(smallFrame.width).toBeLessThan(frame.width);
  expect(smallFrame.height).toBeLessThan(frame.height);
  await windowSize.selectOption("medium");
  const mediumFrame = await page.locator(".console").boundingBox();
  expect(mediumFrame.width).toBeGreaterThan(frame.width);
  expect(mediumFrame.height).toBeGreaterThan(frame.height);
  await windowSize.selectOption("large");
  const largeFrame = await page.locator(".console").boundingBox();
  expect(largeFrame.width).toBeGreaterThan(mediumFrame.width);
  expect(largeFrame.height).toBeGreaterThan(mediumFrame.height);
  await expect(terminalText).toHaveCSS("font-size", "28px");

  await page.reload();
  await expect(page.getByRole("status")).toHaveText("Linux ready", { timeout: 20_000 });
  await expect(terminalText).toHaveCSS("font-family", '"Courier Prime", monospace');
  await expect(terminalText).toHaveCSS("font-size", "28px");
  expect(await page.locator(".console").boundingBox()).toMatchObject({
    width: largeFrame.width,
    height: largeFrame.height,
  });

  await page.setViewportSize({ width: 390, height: 740 });
  const viewport = page.locator("#terminal");
  await expect(viewport).toHaveCSS("overflow-x", "hidden");
  await expect.poll(() => viewport.evaluate((element) => {
    const screen = element.querySelector(".xterm-screen").getBoundingClientRect();
    return screen.width <= element.clientWidth && screen.height <= element.clientHeight;
  })).toBe(true);

  await page.locator(".xterm-helper-textarea").focus();
  await page.keyboard.type('printf "%0200d\\n" 0');
  await page.keyboard.press("Enter");
  const rows = page.locator(".xterm-rows > div");
  await expect.poll(async () => {
    const wrapped = (await rows.allTextContents()).filter((line) => /^0+$/.test(line.trim()));
    return wrapped.length > 1 ? wrapped.join("").trim().length : 0;
  }).toBe(200);
});

test("reset settings restores every appearance default and preserves the guest", async ({ page }) => {
  await page.goto("./");
  await expect(page.getByRole("status")).toHaveText("Linux ready", { timeout: 20_000 });
  const input = page.locator(".xterm-helper-textarea");

  const settings = page.getByRole("button", { name: "Settings", exact: true });
  await settings.click();
  const textColor = page.getByLabel("Text color", { exact: true });
  const borderColor = page.getByLabel("Border color", { exact: true });
  const font = page.getByRole("combobox", { name: "Font", exact: true });
  const size = page.getByRole("spinbutton", { name: "Font size (px)" });
  const windowSize = page.getByRole("combobox", { name: "Window size" });
  const frame = page.locator(".console");
  const terminalText = page.locator(".xterm-rows");

  const restoredValues = {
    "text-color": "#77ccff",
    "border-color": "#ff8800",
    "font-family": "ibm-plex-mono",
    "font-size": "22",
    "window-size": "medium",
  };
  await textColor.fill(restoredValues["text-color"]);
  await borderColor.fill(restoredValues["border-color"]);
  await font.selectOption(restoredValues["font-family"]);
  await size.fill(restoredValues["font-size"]);
  await size.press("Tab");
  await windowSize.selectOption(restoredValues["window-size"]);
  await expect(terminalText).toHaveCSS("color", "rgb(119, 204, 255)");
  await expect(frame).toHaveCSS("border-top-color", "rgb(255, 136, 0)");
  await expect(terminalText).toHaveCSS("font-family", '"IBM Plex Mono", monospace');
  await expect(terminalText).toHaveCSS("font-size", "22px");

  // Simulate a browser restoring form values before the page's module runs.
  await page.route(page.url(), async (route) => {
    const response = await route.fetch();
    const html = await response.text();
    const restore = `<script>
      for (const [id, value] of Object.entries(${JSON.stringify(restoredValues)})) {
        document.getElementById(id).value = value;
      }
    </script>`;
    await route.fulfill({ response, body: html.replace("</body>", restore + "</body>") });
  }, { times: 1 });
  await page.reload();
  await expect(page.getByRole("status")).toHaveText("Linux ready", { timeout: 20_000 });
  await input.focus();
  await page.keyboard.type("touch /tmp/reset-settings-check");
  await page.keyboard.press("Enter");
  await settings.click();

  await expect(page.locator("#reset-settings + #reset-session")).toHaveCount(1);
  await page.getByRole("button", { name: "Reset settings", exact: true }).click();
  await expect(textColor).toHaveValue("#ffffff");
  await expect(borderColor).toHaveValue("#ffffff");
  await expect(font).toHaveValue("default");
  await expect(size).toHaveValue("15");
  await expect(windowSize).toHaveValue("default");
  await expect(terminalText).toHaveCSS("color", "rgb(255, 255, 255)");
  await expect(frame).toHaveCSS("border-top-color", "rgb(255, 255, 255)");
  await expect(terminalText).toHaveCSS("font-family", '"Workbook Default", monospace');
  await expect(terminalText).toHaveCSS("font-size", "15px");
  const savedPreferences = await page.evaluate((ids) => (
    ids.map((id) => localStorage.getItem(`terminal-workbook.${id}`))
  ), Object.keys(restoredValues));
  expect(savedPreferences).toEqual([null, null, null, null, null]);

  await settings.click();
  await input.focus();
  await page.keyboard.type("test -f /tmp/reset-settings-check && echo file-preserved");
  await page.keyboard.press("Enter");
  await expect(page.locator(".xterm-rows > div").filter({ hasText: /^file-preserved$/ })).toHaveCount(1);

  await page.reload();
  await settings.click();
  await expect(textColor).toHaveValue("#ffffff");
  await expect(borderColor).toHaveValue("#ffffff");
  await expect(font).toHaveValue("default");
  await expect(size).toHaveValue("15");
  await expect(windowSize).toHaveValue("default");
});

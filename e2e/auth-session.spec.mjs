import { test, expect } from "@playwright/test";

test("save and reuse an authenticated browser session", async ({
  page,
  context,
  browser,
}) => {
  await page.goto("/");

  // Simulate authentication
  await page.evaluate(() => {
    localStorage.setItem("grandway-auth", "test-session");
  });

  // Save authentication state
  await context.storageState({
    path: "e2e/.auth/user.json",
  });

  // Create a new browser context using the saved session
  const authenticatedContext = await browser.newContext({
    storageState: "e2e/.auth/user.json",
  });

  const authenticatedPage = await authenticatedContext.newPage();
  await authenticatedPage.goto("/");

  // Verify the saved session was restored
  const session = await authenticatedPage.evaluate(() =>
    localStorage.getItem("grandway-auth")
  );

  expect(session).toBe("test-session");

  await authenticatedContext.close();
});
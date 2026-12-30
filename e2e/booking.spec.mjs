
import { test, expect } from "@playwright/test";

test("traveller completes hotel booking", async ({ page }) => {
  await page.goto("/");

  await page.getByLabel("Search destination").fill("Goa");
  await expect(page.getByText("Goa Luxury Hotel")).toBeVisible();

  await page.getByRole("button", { name: "Add to Cart" }).click();
  await page.getByRole("button", { name: "Proceed to Checkout" }).click();

  await page.getByLabel("Email Address").fill("raja@example.com");
  await page.getByLabel("Password").fill("Test@123");

  await page.getByRole("button", { name: "Login" }).click();

  await page.getByRole("button", { name: "Pay Now" }).click();

  await expect(
    page.getByRole("heading", { name: "Booking Confirmed!" })
  ).toBeVisible();
});

test("traveller can retry failed payment", async ({ page }) => {
  await page.goto("/");

  await page.getByLabel("Search destination").fill("Goa");
  await page.getByRole("button", { name: "Add to Cart" }).click();
  await page.getByRole("button", { name: "Proceed to Checkout" }).click();

  await page.getByLabel("Email Address").fill("raja@example.com");
  await page.getByLabel("Password").fill("Test@123");

  await page.getByRole("button", { name: "Login" }).click();

  await page.getByRole("button", {
    name: "Simulate Payment Failure"
  }).click();

  await expect(
    page.getByRole("heading", { name: "Payment Failed" })
  ).toBeVisible();

  await page.getByRole("button", { name: "Retry Payment" }).click();

  await expect(
    page.getByRole("heading", { name: "Checkout" })
  ).toBeVisible();
});
test("logged-out traveller is redirected to login and returns to checkout after login", async ({ page }) => {
  await page.goto("/");

  // Search for a destination
  await page.getByLabel("Search destination").fill("Goa");

  // Add hotel to cart
  await page.getByRole("button", { name: "Add to Cart" }).click();

  // Proceed to checkout while logged out
  await page.getByRole("button", { name: "Proceed to Checkout" }).click();

  // Verify login redirect
  await expect(
    page.getByRole("heading", { name: "Login" })
  ).toBeVisible();

  // Login
  await page.getByLabel("Email Address").fill("raja@example.com");
  await page.getByLabel("Password").fill("Test@123");
  await page.getByRole("button", { name: "Login" }).click();

  // Verify return to checkout
  await expect(
    page.getByRole("heading", { name: "Checkout" })
  ).toBeVisible();
});
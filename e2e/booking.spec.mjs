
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

import { test, expect } from "@playwright/test";
import { validSignupData } from "../test-data/signupData";
import { validagencyData } from "../test-data/agencyData";

test.describe("Signup", () => {
  test("Verify successful signup", async ({ page }) => {
    await page.goto("/");

    const getStartedButton = page
      .getByRole("link")
      .getByRole("button", { name: "Get Started" });

    await getStartedButton.click();
    const termCheckBox = page.getByRole("checkbox");
    await termCheckBox.check();

    await expect(termCheckBox).toBeChecked();

    const continueButton = page.getByRole("button", { name: "Continue" });
    await continueButton.click();

    await expect(
      page.getByRole("heading", {
        name: "Provide your personal details.",
      }),
    ).toBeVisible();

    const firstName = page.getByLabel("First Name");
    const lastName = page.getByLabel("Last Name");
    const email = page.getByLabel("Email Address");
    const phone = page.getByLabel("Phone Number");

    const password = page.locator('input[type="password"][name="password"]');
    const confirmPassword = page.locator(
      'input[type="password"][name="confirmPassword"]',
    );

    await firstName.fill(validSignupData.firstName);
    await lastName.fill(validSignupData.lastName);
    await email.fill(validSignupData.email);
    await phone.fill(validSignupData.phone);
    await password.fill(validSignupData.password);
    await confirmPassword.fill(validSignupData.confirmPassword);

    const nextButton = page.getByRole("button", { name: "Next" });
    await nextButton.click();

    await expect(
      page.getByRole("heading", {
        name: "About your Agency",
      }),
    ).toBeVisible();

    const agencyName = page.getByLabel("Name");
    const agencyRole = page.getByLabel("Role in Agency");
    const agencyEmail = page.getByLabel("Email Address");
    const agencyWebsite = page.getByLabel("Website");
    const agencyAddress = page.getByLabel("Address");
    await page.getByLabel("Region of Operation").selectOption("Nepal");

    await agencyName.fill(validagencyData.Name);
    await agencyRole.fill(validagencyData.Role);
    await agencyEmail.fill(validagencyData.Email);
    await agencyWebsite.fill(validagencyData.Website);
    await agencyAddress.fill(validagencyData.Address);
    
  });
});

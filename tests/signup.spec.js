import { test, expect } from "@playwright/test";
import { validSignupData } from "../test-data/signupData";
import { generatePhoneNumber } from "../utils/generateNumber";
import { validagencyData } from "../test-data/agencyData";
import { validMetricsData } from "../test-data/metricsData";
import { generateEmail, getVerificationCode } from "../utils/mailosaur";
import { validBusinessData } from "../test-data/businessData";

test.describe("Signup", () => {
  test("Verify successful signup", async ({ page }) => {
    await page.goto("/");

    const getStartedButton = page
      .getByRole("link")
      .getByRole("button", { name: "Get Started" });

    await getStartedButton.click();

    await expect(
      page.getByRole("heading", {
        name: "Register Your Agency",
      }),
    ).toBeVisible();

    // click on the terms and condition checkbox

    const termCheckBox = page.getByRole("checkbox");
    await termCheckBox.check();

    await expect(termCheckBox).toBeChecked();

    // click on the continue button

    const continueButton = page.getByRole("button", { name: "Continue" });
    await continueButton.click();

    // page no 1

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

    const randomEmail = await generateEmail();
    const randomPhone = generatePhoneNumber();

    await firstName.fill(validSignupData.firstName);
    await lastName.fill(validSignupData.lastName);
    await email.fill(randomEmail);
    await phone.fill(randomPhone);
    await password.fill(validSignupData.password);
    await confirmPassword.fill(validSignupData.confirmPassword);
    await page.getByRole("button", { name: "Next" }).click();

    //entering the verification code

    await expect(
      page.getByRole("heading", {
        name: "Email Verification code",
        exact: true,
      }),
    ).toBeVisible();

    const verificationCode = await getVerificationCode(randomEmail);

    const otpInput = page.locator('input[data-input-otp="true"]');
    await expect(otpInput).toBeVisible();

    await otpInput.fill(verificationCode);

    const verifyCodeButton = page.getByRole("button", { name: "Verify Code" });
    await verifyCodeButton.click();

    /**************************************************************************** */

    // page no 2

    await expect(
      page.getByRole("heading", {
        name: "About your Agency",
      }),
    ).toBeVisible();

    const agencyName = page.getByLabel("Name");
    const agencyRole = page.getByLabel("Role in Agency");
    const agencyEmail = page.getByLabel("Email Address");
    const agencyWebsite = page.getByLabel("Website");
    const agencyAddress = page.locator('input[name="agency_address"]');
    await page.getByRole("combobox").click();
    await page.getByText("India", { exact: true }).click();
    await page.getByText("Nepal", { exact: true }).click();

    await agencyName.fill(validagencyData.Name);
    await agencyRole.fill(validagencyData.Role);
    await agencyEmail.fill(validagencyData.Email);
    await agencyWebsite.fill(validagencyData.Website);
    await agencyAddress.fill(validagencyData.Address);

    const nextButton = page.getByRole("button", { name: "Next" });
    await nextButton.click();

    /**************************************************************************** */

    // page no 3

    await expect(
      page.getByRole("heading", {
        name: "Experience and Performance Metrics",
      }),
    ).toBeVisible();

    await page.getByRole("combobox").click();
    await page.getByText("3 years", { exact: true }).click();

    const studentRecruitedAnually = page.getByLabel(
      "Number of Students Recruited Annually",
    );
    const focusArea = page.getByLabel("Focus Area");
    const successMetrics = page.getByLabel("Success Metrics");
    await page.getByLabel("Career Counseling").check();
    await page.getByLabel("Admission Applications").check();

    await studentRecruitedAnually.fill(validMetricsData.RecruitedAnually);
    await focusArea.fill(validMetricsData.FocusArea);
    await successMetrics.fill(validMetricsData.SuccessMetrics);

    await nextButton.click();

    /**************************************************************************** */

    // page no 4

    await expect(
      page.getByRole("heading", {
        name: "Provide Business Details and Set Preferences",
      }),
    ).toBeVisible();

    const registrationNumber = page.getByLabel("Business Registration Number");

    await page.getByRole("combobox").click();
    await page.getByText("Australia", { exact: true }).click();
    await page.getByText("Canada", { exact: true }).click();

    await page.getByLabel("Universities").check();
    await page.getByLabel("Colleges").check();

    await registrationNumber.fill(validBusinessData.registrationNumber);

    const fileInput = page.locator('input[type="file"]');

    await fileInput.setInputFiles("test-data/QA-Intern-Task.pdf");

    await expect(page.getByText("QA-Intern-Task.pdf")).toBeVisible();

    await page.getByRole("button", { name: "Submit" }).click();
  });
});

import { test } from "@playwright/test";
import { receiver } from "./receiver_email";

test("Signup Automation Test", async ({ page }) => {
  const inbox = await receiver.inboxes.create({
    prefix: "signup",
  });
  // console.log("Created inbox:", inbox.address);

  await page.goto("https://authorized-partner.vercel.app");
  //   await page.waitForTimeout(3000);
  await page.getByRole("button", { name: "Get Started" }).first().click();
  //   await page.waitForTimeout(3000);

  // terms agree box
  await page.locator("#remember").check();
  //   await page.waitForTimeout(2000);
  await page.getByRole("button", { name: "Continue" }).click();

  // Set up your Account fields fill
  await page.locator('input[name="firstName"]').fill("Test1");
  await page.locator('input[name="lastName"]').fill("Ok1");
  await page.locator('input[name="email"]').fill(inbox.address);
  await page.locator('input[name="phoneNumber"]').fill("9818105416");
  await page.locator('input[name="password"]').fill("Password@1234");
  await page.locator('input[name="confirmPassword"]').fill("Password@1234");

  await page.getByRole("button", { name: "Next" }).click();

  // email code verification
  const { code } = await receiver.emails.waitForOtp({
    recipient: inbox.address,
    since: inbox.createdAt,
    timeout: 60,
  });
  const otpInput = page.locator('input[autocomplete="one-time-code"]');
  await otpInput.fill(code);
  await page.getByRole("button", { name: "Verify Code" }).first().click();

  // Agency Details fields fill
  await page.locator('input[name="agency_name"]').fill("Agency Tap");
  await page.locator('input[name="role_in_agency"]').fill("QA Trainee Role");
  await page.locator('input[name="agency_email"]').fill("agencymail@gmail.com");
  await page.locator('input[name="agency_website"]').fill("www.agencytap.com");
  await page.locator('input[name="agency_address"]').fill("Baneshwor, Nepal");
  await page.getByRole("combobox").click();
  await page.getByRole("dialog").getByPlaceholder("Search...").fill("Nepal");
  await page.getByRole("dialog").getByText("Nepal", { exact: true }).click();
  await page.getByRole("button", { name: "Next" }).first().click();

  // Professional Experience fields fill
  await page.getByRole("combobox").click();
  await page.locator("select").selectOption("1");
  await page
    .locator('input[name="number_of_students_recruited_annually"]')
    .fill("20");
  await page
    .locator('input[name="focus_area"]')
    .fill("Undergraduate admission to UK");
  await page.locator('input[name="success_metrics"]').fill("75");
  await page.locator('[id="_r_b6_-form-item"]').click();
  await page.locator('[id="_r_b6_-form-item"]').click();

  await page.getByRole("button", { name: "Next" }).first().click();

  // Verification and Preferences fields fill
  await page
    .locator('input[name="business_registration_number"]')
    .fill("01234567");

  await page.locator('[id="_r_1dg_-form-item"]').click();
  await page.getByRole("dialog").getByPlaceholder("Search...").fill("Nepal");

  await page.locator('[id="_r_cc_-form-item"]').click();
  await page.locator('[id="_r_cf_-form-item-description"]').click();
  await page.locator('input[name="certification_detail"]').fill("Optional");

  const fileInput = page.locator('input[type="file"]');
  await fileInput.setInputFiles("test-data/SampleFile.pdf");

  await page.getByRole("button", { name: "Submit" }).first().click();

  await page.waitForTimeout(2000);
  // await page.pause();
});

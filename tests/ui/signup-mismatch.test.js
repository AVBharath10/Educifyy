const { Builder, By, until } = require("selenium-webdriver");
const { expect } = require("chai");

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

function uniqueEmail() {
  const ts = Date.now();
  return `selenium_mismatch_${ts}@example.com`;
}

describe("Signup Page - Password Mismatch", function () {
  this.timeout(30000);
  let driver;

  before(async () => {
    driver = await new Builder().forBrowser("chrome").build();
  });

  after(async () => {
    if (driver) await driver.quit();
  });

  it("shows error when passwords do not match", async () => {
    const fullName = process.env.TEST_FULL_NAME || "Selenium User";
    const email = process.env.TEST_EMAIL || uniqueEmail();

    await driver.get(`${BASE_URL}/auth/signup`);

    await driver.findElement(By.id("fullName")).sendKeys(fullName);
    await driver.findElement(By.id("email")).sendKeys(email);
    await driver.findElement(By.id("password")).sendKeys("Password1");
    await driver.findElement(By.id("confirmPassword")).sendKeys("Password2");

    await driver.findElement(By.css("button[type='submit']")).click();

    const alert = await driver.wait(
      until.elementLocated(By.css("[role='alert']")),
      5000
    );

    const text = await alert.getText();
    expect(text).to.match(/passwords do not match/i);
  });
});

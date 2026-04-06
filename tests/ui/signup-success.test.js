const { Builder, By, until } = require("selenium-webdriver");

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

function uniqueEmail() {
  const ts = Date.now();
  return `selenium_${ts}@example.com`;
}

describe("Signup Page - Success", function () {
  this.timeout(30000);
  let driver;

  before(async () => {
    driver = await new Builder().forBrowser("chrome").build();
  });

  after(async () => {
    if (driver) await driver.quit();
  });

  it("signs up with valid data", async () => {
    const fullName = process.env.TEST_FULL_NAME || "Selenium User";
    const email = process.env.TEST_EMAIL || uniqueEmail();
    const password = process.env.TEST_PASSWORD || "Password1";

    await driver.get(`${BASE_URL}/auth/signup`);

    await driver.findElement(By.id("fullName")).sendKeys(fullName);
    await driver.findElement(By.id("email")).sendKeys(email);
    await driver.findElement(By.id("password")).sendKeys(password);
    await driver.findElement(By.id("confirmPassword")).sendKeys(password);

    await driver.findElement(By.css("button[type='submit']")).click();

    await driver.wait(until.urlContains("/dashboard"), 10000);
  });
});

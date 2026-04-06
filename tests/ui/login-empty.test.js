const { Builder, By, until } = require("selenium-webdriver");
const { expect } = require("chai");

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

describe("Login Page - Empty Submit", function () {
  this.timeout(30000);
  let driver;

  before(async () => {
    driver = await new Builder().forBrowser("chrome").build();
  });

  after(async () => {
    if (driver) await driver.quit();
  });

  it("shows validation error for empty submit", async () => {
    await driver.get(`${BASE_URL}/auth/login`);

    const submitBtn = await driver.findElement(By.css("button[type='submit']"));
    await submitBtn.click();

    const alert = await driver.wait(
      until.elementLocated(By.css("[role='alert']")),
      5000
    );

    const text = await alert.getText();
    expect(text).to.match(/email is required/i);
  });
});

const { Builder, By, until } = require("selenium-webdriver");
const { expect } = require("chai");

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

describe("Login Page - Invalid Password", function () {
  this.timeout(30000);
  let driver;

  before(async () => {
    driver = await new Builder().forBrowser("chrome").build();
  });

  after(async () => {
    if (driver) await driver.quit();
  });

  it("shows error for invalid password", async () => {
    const email = process.env.TEST_EMAIL;
    const wrongPassword = process.env.TEST_WRONG_PASSWORD || "WrongPass1";

    if (!email) {
      throw new Error("Set TEST_EMAIL before running.");
    }

    await driver.get(`${BASE_URL}/auth/login`);

    await driver.findElement(By.id("email")).sendKeys(email);
    await driver.findElement(By.id("password")).sendKeys(wrongPassword);

    await driver.findElement(By.css("button[type='submit']")).click();

    const alert = await driver.wait(
      until.elementLocated(By.css("[role='alert']")),
      5000
    );

    const text = await alert.getText();
    expect(text).to.match(/invalid email or password/i);
  });
});

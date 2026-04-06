const { Builder, By, until } = require("selenium-webdriver");

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

describe("Login Page - Valid Login", function () {
  this.timeout(30000);
  let driver;

  before(async () => {
    driver = await new Builder().forBrowser("chrome").build();
  });

  after(async () => {
    if (driver) await driver.quit();
  });

  it("logs in with valid credentials", async () => {
    const email = process.env.TEST_EMAIL;
    const password = process.env.TEST_PASSWORD;

    if (!email || !password) {
      throw new Error("Set TEST_EMAIL and TEST_PASSWORD before running.");
    }

    await driver.get(`${BASE_URL}/auth/login`);

    await driver.findElement(By.id("email")).sendKeys(email);
    await driver.findElement(By.id("password")).sendKeys(password);

    await driver.findElement(By.css("button[type='submit']")).click();

    await driver.wait(until.urlContains("/dashboard"), 10000);
  });
});

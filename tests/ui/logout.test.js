const { Builder, By, until } = require("selenium-webdriver");

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

describe("Logout Flow", function () {
  this.timeout(40000);
  let driver;

  before(async () => {
    driver = await new Builder().forBrowser("chrome").build();
  });

  after(async () => {
    if (driver) await driver.quit();
  });

  it("logs out and redirects to login", async () => {
    const email = process.env.TEST_EMAIL;
    const password = process.env.TEST_PASSWORD;

    if (!email || !password) {
      throw new Error("Set TEST_EMAIL and TEST_PASSWORD before running.");
    }

    // Login first
    await driver.get(`${BASE_URL}/auth/login`);
    await driver.findElement(By.id("email")).sendKeys(email);
    await driver.findElement(By.id("password")).sendKeys(password);
    await driver.findElement(By.css("button[type='submit']")).click();
    await driver.wait(until.urlContains("/dashboard"), 10000);

    // Click logout button in sidebar (title="Logout")
    const logoutBtn = await driver.wait(
      until.elementLocated(By.css("button[title='Logout']")),
      10000
    );
    await logoutBtn.click();

    // Expect redirect to login
    await driver.wait(until.urlContains("/auth/login"), 10000);
  });
});

const { test, expect } = require("@playwright/test");
const LoginPage = require("../../pages/loginPage");
const LogoutPage = require("../../pages/LogoutPage");

test("PB-004 Logout after successful login", async({page})=>{

    await page.goto("https://parabank.parasoft.com/parabank/index.htm")
    

    //login
    const loginPage = new LoginPage;
    loginPage.login("abhishek","abhishek");
    
    

    //logout
    const logoutPage = new LogoutPage;
    logoutPage.logout();

    await expect(page).toHaveURL(/parabank\/index\.htm/);

    await expect(page.locator('input[@name="username"]')).toBeVisible();

    
})
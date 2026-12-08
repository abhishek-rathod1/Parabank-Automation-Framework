import {test, expect } from "@playwright/test";
import LoginPage from "../../pages/loginPage";


test("PB-001 Login with valid credential", async ({page})=>{

    await page.goto("https://parabank.parasoft.com/parabank/index.htm");
    
    const loginPage = new LoginPage(page);
    await loginPage.login('john11', 'demo');

    await expect(page.locator('text=Accounts Overview')).toBeVisible();
    
    // expect(page.url()).toBe("https://parabank.parasoft.com/parabank/overview.htm");


})

test("PB-002 Login with invalid credential", async ({page})=>{

    await page.goto("https://parabank.parasoft.com/parabank/index.htm");
    
    const loginPage = new LoginPage(page);
    await loginPage.login('john11', 'demo');

    await expect(page.locator('//h1[@class="title"]')).toBeVisible();
    
    // expect(page.url()).toBe("https://parabank.parasoft.com/parabank/overview.htm");


})

test("PB-003 Submit login with both fields blank", async ({page})=>{

    await page.goto("https://parabank.parasoft.com/parabank/index.htm");
    
    const loginPage = new LoginPage(page);
    await loginPage.login('', '');
    

    await expect(page.locator('//h1[@class="title"]')).toBeVisible();
    
    // expect(page.url()).toBe("https://parabank.parasoft.com/parabank/overview.htm");


})



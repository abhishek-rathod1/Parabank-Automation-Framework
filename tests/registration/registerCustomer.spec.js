const { test, expect } = require("@playwright/test");
const RegistrationPage = require("../../pages/RegistrationPage");
const { generateUser } = require('../../utils/testDataGenerator');


test("PB-006 Register new customer with valid unique data", async({page})=>{

    //generate test
    const testUserData = generateUser();
    console.log(testUserData);

    
    //Navigate to Parabank login page
    await page.goto("https://parabank.parasoft.com/parabank/index.htm")

    //click register link
    await page.locator("text=Register").click();

    //verify registration page heading
    await expect(page.locator('h1.title')).toHaveText('Signing up is easy!');

    const registerPage = new RegistrationPage(page);

    await registerPage.register(testUserData)

    await expect(page.locator('.title')).toContainText(`Welcome ${testUserData.username}`);

})

test("PB-007 Register with required fields missing", async({page})=>{
    
})
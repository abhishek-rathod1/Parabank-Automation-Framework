const { expect, test } = require("@playwright/test");

test("PB-005 Open registration form from login page", async({page})=>{

    //Navigate to Parabank login page
    await page.goto("https://parabank.parasoft.com/parabank/index.htm")

    //click register link
    await page.locator("text=Register").click();

    //verify registration page heading
    await expect(page.locator('h1.title')).toHaveText('Signing up is easy!');

    const fields = [
        '#customer\\.firstName',
        '#customer\\.lastName',
        '#customer\\.address\\.street',
        '#customer\\.address\\.city',
        '#customer\\.address\\.state',
        '#customer\\.address\\.zipCode',
        '#customer\\.phoneNumber',
        '#customer\\.ssn',
        '#customer\\.username',
        '#customer\\.password',
        '#repeatedPassword'
    ];

    for(const field of fields){
        await expect(page.locator(field)).toBeVisible();
    }

    
})
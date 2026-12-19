//import { test, expect } from '@Playwright/test';
const { test ,  expect} = require ('@playwright/test');

test('LocatingSingleElement' , async ({page})=>{

    await page.goto('https://www.demoblaze.com/index.html');

    //Locating elements
    //click on login button-property
    await page.locator('id=login2').click()
    //await page.click('id="login2"');

    //enter the username using CSS selector
    await page.fill("#loginusername","pavanol");
    //await page.type('#loginusername','pavanol');
    //await page.loactor().fill('');

    //enter the password using css selector
    await page.fill('#loginpassword','test@123');
    //await page.type('#loginpassword','test@123');
    //await page.locator('#loginpassword').fill('test@123');

//clicking on login button using xpath
    await page.click("//button[normalize-space()='Log in']");

    //verify the logout button
    const logout=await page.locator("//a[@id='logout2']");
    await expect(logout).toBeVisible();
    await page.close();

})

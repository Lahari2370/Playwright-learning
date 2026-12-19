import {test,expect} from '@playwright/test'

test("Screenshot for all Test",async ({page})=>{
    await page.goto("https://www.demoblaze.com/index.html");
    await page.locator("#login2").click();
    await page.locator("#loginusername").fill("pavanol");
    await page.locator("#loginpassword").fill("test@123");
    await page.locator("button[onclick='logIn()']").click();
    await page.locator("#logout2").click();

})
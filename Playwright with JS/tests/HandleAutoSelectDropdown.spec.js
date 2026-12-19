const {test,expect} =require("@playwright/test");

test("Autoselect Dropdown", async ({page})=>{

    await page.goto("https://www.redbus.in/");

    await page.locator("#srcinput").fill("Delhi");

    








})
const {test,expect}=require("@playwright/test");

test("Radio button",async ({page})=>
{
    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.locator("//input[@id='male']").check();
    //Assertions
    await expect(await page.locator("//input[@id='male']")).toBeChecked();
     expect(await page.locator("//input[@id='male']").isChecked()).toBeTruthy();

     expect(await page.locator("//input[@id='female']").isChecked()).toBeFalsy();





    await page.waitForTimeout(5000);
})
const {test,expect}=require("@playwright/test")

test("InputBox",async ({page})=>{

   await page.goto("https://testautomationpractice.blogspot.com/");

   //input box-name
    //Assertions
    await expect(page.locator("//input[@id='name']")).toBeVisible();
    await expect(page.locator("//input[@id='name']")).toBeEmpty();
    await expect(page.locator("//input[@id='name']")).toBeEditable();
    await expect(page.locator("//input[@id='name']")).toBeEnabled();


    await page.locator("//input[@id='name']").fill("Lahari");
    //waits for 5 seconds after launching the url
    await page.waitForTimeout(5000);





})
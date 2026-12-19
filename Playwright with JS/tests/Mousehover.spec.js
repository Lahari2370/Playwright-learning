const {test,expect}=require("@playwright/test");

test("Mouse hover",async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    const dropdown=await page.locator(".dropbtn");
    const select=await page.locator("//a[normalize-space()='Laptops']");

    //Mouse hover
    await dropdown.hover();
    await select.hover();

await page.waitForTimeout(5000);
})
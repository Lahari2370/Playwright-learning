const{test,expect}=require("@playwright/test");

test("Mouse DoubleClick",async ({page})=>{


    await page.goto("https://testautomationpractice.blogspot.com/");
    const button=page.locator("button[ondblclick='myFunction1()']");
//double click
    await button.dblclick();

    const f2=await page.locator("#field2");

    await expect(f2).toHaveValue('Hello World!');
await page.waitForTimeout(5000);
})